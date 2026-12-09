import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { PlanDocument } from "@/components/plan-document";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FinnMark } from "@/components/finn/flagship";
import finnCss from "@/components/finn/finn.css?url";
import { Textarea } from "@/components/ui/textarea";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { generatePlan } from "@/lib/plans.functions";
import type { SavedPlan } from "@/lib/plan-types";
import { toast } from "sonner";

export const Route = createFileRoute("/finn/app")({
  head: () => ({
    meta: [{ title: "Build your local business plan | Foundry Finn" }],
    links: [{ rel: "stylesheet", href: finnCss }],
  }),
  component: FinnApp,
});

const STEPS = ["Your skill", "Your ZIP code", "Your budget"];

const BUDGETS = ["Under $500", "$500–$2,000", "$2,000–$5,000", "$5,000–$10,000", "$10,000+"];

const RESEARCH = [
  "Reading the zip code",
  "Mapping the city and county",
  "Scanning live competitors",
  "Checking local income and pricing",
  "Finding groups and rooms you can walk into",
  "Building the 10X channel model",
  "Drafting brand direction",
  "Sequencing the 14-day launch",
  "Assembling the eleven sections",
];

function FinnApp() {
  const { user, isPending } = useCurrentUserState();
  const [step, setStep] = useState(0);
  const [skill, setSkill] = useState("");
  const [zip, setZip] = useState("");
  const [budget, setBudget] = useState("");
  const [phase, setPhase] = useState<"intake" | "running" | "done">("intake");
  const [tick, setTick] = useState(0);
  const [saved, setSaved] = useState<SavedPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2200);
    return () => window.clearInterval(id);
  }, [phase]);

  if (isPending) {
    return (
      <FinnWorkspace>
        <div className="ff-intake-shell" role="status">
          Opening your workspace…
        </div>
      </FinnWorkspace>
    );
  }
  if (!user) return <RedirectToSignIn />;

  async function run() {
    setError(null);
    setPhase("running");
    setTick(0);
    try {
      const result = await generatePlan({
        data: { skill, zip, budget },
      });
      setSaved(result);
      setPhase("done");
      toast.success("Blueprint ready.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Finn could not finish the plan.";
      if (message === "Unauthorized") {
        setError("Sign in to generate a plan.");
      } else {
        setError(message);
      }
      setPhase("intake");
      toast.error(message);
    }
  }

  if (phase === "done" && saved) {
    return (
      <PageShell>
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl">Blueprint · {saved.zip}</h1>
              <p className="mt-1 text-sm text-muted">
                Saved to your account. The 11-day launch starts now.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link to="/launch">Open the launch sequence</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/plans/$planId" params={{ planId: String(saved.id) }}>
                  Keep this page
                </Link>
              </Button>
            </div>
          </div>
          <PlanDocument plan={saved.plan} storageKey={`plan-${saved.id}`} allowDownload />
        </div>
      </PageShell>
    );
  }

  return (
    <FinnWorkspace>
      <div className="ff-intake-shell">
        <p className="ff-eyebrow">
          <span /> Your local business plan
        </p>
        <h1>
          A blueprint <em>for your block.</em>
        </h1>
        <ol aria-label="Plan setup" className="ff-step-track">
          {STEPS.map((label, index) => (
            <li key={label} aria-current={step === index ? "step" : undefined}>
              {label}
            </li>
          ))}
        </ol>

        {phase === "running" ? (
          <div className="ff-intake-card" role="status">
            <Loader2 className="animate-spin" aria-hidden="true" />
            <h2 className="my-4 text-3xl">Building your blueprint</h2>
            <p>{RESEARCH[tick % RESEARCH.length]}</p>
            <p className="ff-intake-help mt-3 text-sm">
              Keep this page open while Finn researches {zip}.
            </p>
          </div>
        ) : null}

        {phase === "intake" ? (
          <form
            className="ff-intake-card"
            onSubmit={(e) => {
              e.preventDefault();
              if (step === 0 && skill.trim().length < 3) return;
              if (step === 1 && !/^\d{5}$/.test(zip.trim())) return;
              if (step === 2 && !budget) return;
              if (step < 2) setStep(step + 1);
              else void run();
            }}
          >
            {error ? (
              <p className="ff-error" role="alert">
                {error}
              </p>
            ) : null}

            {step === 0 ? (
              <div>
                <Label htmlFor="skill" className="text-base">
                  What are you good at — or interested in?
                </Label>
                <p className="ff-intake-help mt-1 text-sm">
                  A trade, a craft, a service, a thing neighbors already ask you for.
                </p>
                <Textarea
                  id="skill"
                  className="mt-4"
                  autoFocus
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  placeholder="Mobile pet grooming, pressure washing, bookkeeping for trades…"
                />
              </div>
            ) : null}

            {step === 1 ? (
              <div>
                <Label htmlFor="zip" className="text-base">
                  What’s your zip code?
                </Label>
                <p className="ff-intake-help mt-1 text-sm">
                  All research is local. Five digits. United States.
                </p>
                <Input
                  id="zip"
                  className="mt-4 max-w-40 font-display text-lg tracking-widest"
                  inputMode="numeric"
                  pattern="\d{5}"
                  maxLength={5}
                  autoFocus
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  placeholder="19103"
                />
              </div>
            ) : null}

            {step === 2 ? (
              <fieldset>
                <legend>What’s your startup budget?</legend>
                <p className="ff-intake-help mt-1 text-sm">
                  Finn will only recommend tools and moves that fit this number.
                </p>
                <div className="ff-budget-options">
                  {BUDGETS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className="ff-budget"
                      aria-pressed={budget === b}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                className="ff-button ff-button-outline"
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                <ArrowLeft className="size-4" /> Back
              </button>
              <button className="ff-button ff-button-primary" type="submit">
                {step < 2 ? (
                  <>
                    Continue <ArrowRight className="size-4" />
                  </>
                ) : (
                  "Build the plan"
                )}
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </FinnWorkspace>
  );
}

function FinnWorkspace({ children }: { children: React.ReactNode }) {
  return (
    <div className="ff ff-workspace">
      <header className="ff-workspace-nav">
        <div className="ff-container ff-nav">
          <Link to="/finn" aria-label="Foundry Finn home">
            <FinnMark />
          </Link>
          <Link to="/dashboard" className="ff-text-link">
            My account
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
