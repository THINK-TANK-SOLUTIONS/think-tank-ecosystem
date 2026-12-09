"""Publish Foundry Finn files to the existing Think Tank Firebase Hosting site."""

import argparse
import concurrent.futures
import gzip
import hashlib
import json
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

SITE_ID = "think-tank-solutions-ai"
SITE = f"sites/{SITE_ID}"
HOST = "https://thinktanksolutionsai.cloud"
PREVIOUS_LANDING = b'https://foundry-finn.vercel.app/finn'
PUBLIC_LANDING = (HOST + "/finn/").encode()
API = "https://firebasehosting.googleapis.com/v1beta1/"


def request(url, method="GET", body=None, *, headers=None):
    req = urllib.request.Request(url, data=body, method=method, headers=headers or {})
    with urllib.request.urlopen(req, timeout=45) as response:
        return response.read()


def public_file(origin, path):
    return request(origin + path, headers={"Accept-Encoding": "identity"})


def deploy(root, link_parent):
    token = subprocess.check_output(["gcloud", "auth", "print-access-token"], text=True).strip()
    authorization = {"Authorization": "Bearer " + token}

    def api(path, method="GET", body=None, query=None):
        url = API + path
        if query:
            url += "?" + urllib.parse.urlencode(query)
        data = json.dumps(body).encode() if body is not None else None
        headers = {**authorization, "Content-Type": "application/json"}
        return json.loads(request(url, method, data, headers=headers))

    def live():
        releases = api(SITE + "/releases", query={"pageSize": 1})
        return releases["releases"][0]["version"]["name"]

    firebase_origin = f"https://{SITE_ID}.web.app"
    web_home = public_file(firebase_origin, "/")
    custom_home = public_file(HOST, "/")
    if web_home != custom_home:
        raise RuntimeError("The Firebase web.app and branded domain serve different homepages.")
    previous = live()
    config = api(previous).get("config", {})
    files = {}
    page = None
    while True:
        listing = api(previous + "/files", query={"pageSize": 1000, **({"pageToken": page} if page else {})})
        files.update({f["path"]: f["hash"] for f in listing.get("files", [])})
        page = listing.get("nextPageToken")
        if not page:
            break
    before_count = len(files)

    changed = {}
    for file in sorted(root.rglob("*")):
        if not file.is_file():
            continue
        path = "/" + file.relative_to(root).as_posix()
        if not path.startswith(("/finn/", "/finn-media/")):
            raise RuntimeError(f"Refusing to publish a file outside Foundry Finn: {path}")
        changed[path] = file.read_bytes()
    if "/finn/index.html" not in changed or "/finn-media/finn.css" not in changed:
        raise RuntimeError("The rendered flagship and its stylesheet are required.")

    if link_parent:
        href = b'href="' + PREVIOUS_LANDING + b'"'
        if href not in web_home:
            raise RuntimeError("Expected Foundry Finn links are missing from the current homepage.")
        if "/index.html" not in files:
            raise RuntimeError("Expected parent index.html is absent from the Hosting manifest.")
        changed["/index.html"] = web_home.replace(href, b'href="' + PUBLIC_LANDING + b'"')
    packed = {}
    for path, data in changed.items():
        blob = gzip.compress(data, mtime=0)
        digest = hashlib.sha256(blob).hexdigest()
        files[path] = digest
        packed[digest] = blob

    if live() != previous:
        raise RuntimeError("Another Firebase release went live. Read the new version before retrying.")
    version = api(SITE + "/versions", "POST", {"config": config})["name"]
    populated = api(version + ":populateFiles", "POST", {"files": files})

    def upload(digest):
        if digest not in packed:
            raise RuntimeError("Firebase requested a preserved file. The release was stopped.")
        for delay in (1, 2, None):
            try:
                request(
                    populated["uploadUrl"] + "/" + digest,
                    "POST",
                    packed[digest],
                    headers={**authorization, "Content-Type": "application/octet-stream"},
                )
                return
            except urllib.error.URLError as error:
                if delay is None or (
                    isinstance(error, urllib.error.HTTPError) and error.code not in (429, 500, 502, 503, 504)
                ):
                    raise
                time.sleep(delay)

    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(upload, populated.get("uploadRequiredHashes", [])))
    api(version, "PATCH", {"status": "FINALIZED"}, {"updateMask": "status"})
    if live() != previous:
        raise RuntimeError("Another Firebase release went live while staging. The staged version was not promoted.")
    released = api(SITE + "/releases", "POST", {}, {"versionName": version})
    print(
        json.dumps({"previous": previous, "version": version, "release": released["name"],
                    "prior_paths": before_count, "updated_paths": len(changed), "total_paths": len(files)}),
        flush=True,
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--link-parent", action="store_true")
    args = parser.parse_args()
    deploy(args.directory, args.link_parent)
