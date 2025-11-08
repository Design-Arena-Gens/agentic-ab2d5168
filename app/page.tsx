'use client';

import { useMemo, useState } from "react";
import { generateReelPlan, type ReelAgentInput } from "@/lib/generator";

type GeneratedPlan = ReturnType<typeof generateReelPlan>;

const DEFAULT_INPUT: ReelAgentInput = {
  topic: "content marketing",
  targetAudience: "solo creators",
  tone: "bold and expert",
  goal: "drive high-intent leads",
  duration: 30,
  cta: "",
  platform: "instagram",
  hookStyle: "curiosity",
};

const DURATION_OPTIONS = [15, 30, 45, 60];
const HOOK_OPTIONS = [
  { value: "curiosity", label: "Curiosity" },
  { value: "educational", label: "Educational" },
  { value: "emotional", label: "Emotional POV" },
  { value: "contrarian", label: "Contrarian" },
  { value: "inspirational", label: "Inspirational" },
];

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-black/20">
      <legend className="px-2 text-xs uppercase tracking-wide text-slate-400">
        {legend}
      </legend>
      <div className="grid gap-4 pt-2">{children}</div>
    </fieldset>
  );
}

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      className="flex flex-col gap-1 text-sm text-slate-200"
      htmlFor={htmlFor}
    >
      <span className="font-medium text-slate-100">{children}</span>
    </label>
  );
}

function Input({
  id,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  id: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      id={id}
      name={id}
      value={value}
      type={type}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none ring-slate-400 transition focus:border-slate-500 focus:ring-2"
    />
  );
}

function TextArea({
  id,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      id={id}
      name={id}
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none ring-slate-400 transition focus:border-slate-500 focus:ring-2"
    />
  );
}

function Section({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      </div>
      <ul className="mt-4 grid gap-2 text-sm text-slate-200">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className="rounded-lg border border-slate-800 bg-slate-950/70 px-4 py-3"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const [form, setForm] = useState<ReelAgentInput>(DEFAULT_INPUT);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const activePlan = useMemo(() => {
    if (plan) return plan;
    return generateReelPlan(DEFAULT_INPUT);
  }, [plan]);

  const handleGenerate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    const result = generateReelPlan(form);
    setPlan(result);
    setTimeout(() => setIsGenerating(false), 350);
  };

  const updateForm = <Key extends keyof ReelAgentInput>(
    key: Key,
    value: ReelAgentInput[Key]
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-6 py-12">
      <header className="rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-600/20 via-slate-900 to-slate-950 p-10 shadow-2xl shadow-black/30">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase text-indigo-200">
              Reel Crater Agent
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-slate-50 md:text-5xl">
              Launch scroll-stopping reels with a tactical content copilot.
            </h1>
            <p className="text-base text-slate-300">
              Feed the agent your niche, goal, and tone. Receive hooks, scripts,
              shot lists, captions, and CTA copy engineered for virality across
              Instagram, TikTok, and YouTube Shorts.
            </p>
          </div>
          <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-200">
            <div>
              <p className="text-xs uppercase text-slate-400">Latency</p>
              <p className="font-semibold text-lime-300">0.3s average</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-400">Output</p>
              <p className="font-semibold text-sky-300">
                Hooks · Beats · B-Roll · CTAs
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-400">Deploy-ready</p>
              <p className="font-semibold text-pink-300">Vercel optimized</p>
            </div>
          </div>
        </div>
      </header>

      <section className="grid gap-10 lg:grid-cols-[320px_1fr]">
        <form
          className="flex flex-col gap-6"
          onSubmit={handleGenerate}
          autoComplete="off"
        >
          <Fieldset legend="Creative Blueprint">
            <Label htmlFor="topic">
              Topic / Offer
              <Input
                id="topic"
                value={form.topic}
                placeholder="e.g. content marketing sprints"
                onChange={(value) => updateForm("topic", value)}
              />
            </Label>
            <Label htmlFor="targetAudience">
              Target Audience
              <Input
                id="targetAudience"
                value={form.targetAudience}
                placeholder="e.g. solo creators"
                onChange={(value) => updateForm("targetAudience", value)}
              />
            </Label>
            <Label htmlFor="goal">
              Conversion Goal
              <Input
                id="goal"
                value={form.goal}
                placeholder="e.g. capture leads via DM"
                onChange={(value) => updateForm("goal", value)}
              />
            </Label>
            <Label htmlFor="platform">
              Primary Platform
              <Input
                id="platform"
                value={form.platform}
                placeholder="e.g. instagram"
                onChange={(value) => updateForm("platform", value)}
              />
            </Label>
          </Fieldset>

          <Fieldset legend="Tone & Vibe">
            <Label htmlFor="tone">
              Narrative Tone
              <Input
                id="tone"
                value={form.tone}
                placeholder="e.g. bold yet empathetic"
                onChange={(value) => updateForm("tone", value)}
              />
            </Label>
            <Label htmlFor="hookStyle">
              Hook Style
              <select
                id="hookStyle"
                name="hookStyle"
                value={form.hookStyle}
                onChange={(event) =>
                  updateForm("hookStyle", event.target.value)
                }
                className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none ring-slate-400 transition focus:border-slate-500 focus:ring-2"
              >
                {HOOK_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Label>
          </Fieldset>

          <Fieldset legend="Timing & CTA">
            <div className="grid grid-cols-2 gap-4">
              <Label htmlFor="duration">
                Duration
                <select
                  id="duration"
                  name="duration"
                  value={form.duration}
                  onChange={(event) =>
                    updateForm("duration", Number(event.target.value))
                  }
                  className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none ring-slate-400 transition focus:border-slate-500 focus:ring-2"
                >
                  {DURATION_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option} seconds
                    </option>
                  ))}
                </select>
              </Label>
              <Label htmlFor="cta">
                Custom CTA
                <Input
                  id="cta"
                  value={form.cta}
                  placeholder="Optional custom CTA"
                  onChange={(value) => updateForm("cta", value)}
                />
              </Label>
            </div>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl border border-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-900/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-wait disabled:opacity-70"
              disabled={isGenerating}
            >
              {isGenerating ? "Synthesizing..." : "Generate Playbook"}
              <span
                aria-hidden
                className="hidden text-xs uppercase tracking-wide md:inline-block"
              >
                {isGenerating ? "agent at work" : "instant output"}
              </span>
            </button>
          </Fieldset>
        </form>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/50 p-6 shadow-xl shadow-indigo-900/20">
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase text-indigo-300">
                Viral Hook
              </span>
              <p className="text-2xl font-semibold text-white">
                {activePlan.hook}
              </p>
              <p className="text-xs text-slate-400">
                Tone calibration: {form.tone || DEFAULT_INPUT.tone}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h3 className="text-lg font-semibold text-slate-100">
                Beat Timeline
              </h3>
              <ul className="mt-4 grid gap-3 text-sm text-slate-200">
                {activePlan.scriptBeats.map((beat) => (
                  <li
                    key={beat.timestamp}
                    className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
                  >
                    <span className="text-xs font-semibold uppercase text-indigo-300">
                      {beat.timestamp}
                    </span>
                    <span>{beat.line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h3 className="text-lg font-semibold text-slate-100">
                Shot Architecture
              </h3>
              <ul className="mt-4 grid gap-3 text-sm text-slate-200">
                {activePlan.shots.map((shot, index) => (
                  <li
                    key={`${shot.shot}-${index}`}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-slate-50">
                      {shot.shot}
                    </p>
                    <p className="text-xs text-slate-400">{shot.action}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Section title="Captions" items={activePlan.captions} />
          <Section title="Voice Over Prompts" items={activePlan.voiceOver} />

          <div className="grid gap-6 lg:grid-cols-2">
            <Section title="B-Roll Prompts" items={activePlan.bRollIdeas} />
            <Section title="Hashtag Stack" items={activePlan.hashtags} />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Post Copy</h3>
            <p className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-200">
              {activePlan.postCopy}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
