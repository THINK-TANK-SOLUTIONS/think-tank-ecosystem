import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { signOut } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { FinnMark } from "./flagship";
import finnCss from "./finn.css?url";

export function finnWorkspaceHead(title: string) {
  return {
    meta: [{ title: title + " | Foundry Finn" }, { name: "theme-color", content: "#faf6ed" }],
    links: [{ rel: "stylesheet", href: finnCss }],
  };
}

export function FinnWorkspace({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();

  return (
    <div className="ff ff-workspace">
      <a className="ff-skip" href="#finn-workspace-content">
        Skip to content
      </a>
      <header className="ff-workspace-nav">
        <div className="ff-container ff-nav">
          <a href="/" aria-label="Foundry Finn home">
            <FinnMark />
          </a>
          <Link to="/finn/app" reloadDocument className="ff-button ff-button-primary">
            New report <ArrowRight aria-hidden="true" />
          </Link>
          <nav aria-label="Workspace">
            <Link to="/plans/sample">Sample report</Link>
            <Link to="/launch">Launch checklist</Link>
            {user && <Link to="/dashboard">My reports</Link>}
          </nav>
          <div className="ff-workspace-account">
            {user ? (
              <button type="button" className="ff-text-link" onClick={() => void signOut("/login")}>
                Sign out
              </button>
            ) : isPending ? null : (
              <Link to="/login" className="ff-text-link">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>
      <main id="finn-workspace-content" className="ff-workspace-main">
        {children}
      </main>
      <footer className="ff-container ff-footer">
        <a href="https://thinktanksolutionsai.cloud/finn/guides/">Business guides</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="https://thinktanksolutionsai.cloud/">Think Tank Solutions AI</a>
      </footer>
    </div>
  );
}
