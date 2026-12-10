import { createFileRoute, Navigate, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { GROK_PROVIDERS, authClient, authEnabled, signIn, socialSignInEnabled } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { FinnWorkspace, finnWorkspaceHead } from "@/components/finn/workspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => finnWorkspaceHead("Sign in"),
  validateSearch: (search: Record<string, unknown>): { next?: "/finn/app" } => ({
    next: search.next === "/finn/app" ? ("/finn/app" as const) : undefined,
  }),
  component: Login,
});

function Login() {
  const { user, isPending } = useCurrentUserState();
  const navigate = useNavigate();
  const { next } = Route.useSearch();
  const destination = next ?? "/dashboard";
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  if (!isPending && user) {
    return <Navigate to={destination} />;
  }

  async function onEmail(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "up") {
        const { error } = await authClient.signUp.email({
          email,
          password,
          name: name || email.split("@")[0] || "Operator",
        });
        if (error) throw new Error(error.message ?? "Could not create the account.");
      } else {
        const { error } = await authClient.signIn.email({ email, password });
        if (error) throw new Error(error.message ?? "Could not sign in.");
      }
      toast.success(mode === "up" ? "Welcome in." : "Signed in.");
      await navigate({ to: destination });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <FinnWorkspace>
      <div className="ff-login-layout">
        <div className="ff-login-image" aria-hidden="true" />
        <div className="ff-login-card">
          <p className="ff-eyebrow">
            <span /> Your Foundry Finn account
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
            {mode === "up" ? "Make it yours." : "Welcome to Finn."}
          </h1>
          <p className="mt-2 text-sm text-muted">
            Save your free business blueprint and come back to your launch checklist.
          </p>

          {authEnabled && socialSignInEnabled ? (
            <>
              <div className="mt-6 grid gap-2">
                {GROK_PROVIDERS.map((p) => (
                  <Button
                    key={p.providerId}
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      void signIn(p.providerId, {
                        callbackURL: destination,
                        errorCallbackURL: next ? "/login?next=%2Ffinn%2Fapp" : "/login",
                      })
                    }
                  >
                    Continue with {p.label}
                  </Button>
                ))}
              </div>
              <div className="my-6 flex items-center gap-3 text-xs text-subtle">
                <span className="h-px flex-1 bg-border" />
                or email
                <span className="h-px flex-1 bg-border" />
              </div>
            </>
          ) : null}
          {!authEnabled ? (
            <p className="mt-6 text-sm text-muted">Sign-in is disabled.</p>
          ) : null}

          <form onSubmit={(e) => void onEmail(e)} className="space-y-3">
            {mode === "up" ? (
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            ) : null}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Working…" : mode === "up" ? "Create account" : "Sign in"}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            {mode === "up" ? "Already here?" : "New?"}{" "}
            <button
              type="button"
              className="text-fg underline-offset-4 hover:underline"
              onClick={() => setMode(mode === "up" ? "in" : "up")}
            >
              {mode === "up" ? "Sign in" : "Create an account"}
            </button>
          </p>
        </div>
      </div>
    </FinnWorkspace>
  );
}
