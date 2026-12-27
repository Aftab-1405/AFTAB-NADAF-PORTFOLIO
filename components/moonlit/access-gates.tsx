"use client";

import { useState, type ReactNode } from "react";

type GateState = "passed" | "stopped" | "waiting";

type Request = {
  id: string;
  label: string;
  /** Index of the check that refuses the request, or null if all pass. */
  stoppedAt: number | null;
  result: string;
};

const GATES = [
  { name: "Session", question: "Is this a valid sign-in?" },
  { name: "Ownership", question: "Is this conversation theirs?" },
  { name: "SQL policy", question: "Is this query read-only?" },
] as const;

const REQUESTS: readonly [Request, ...Request[]] = [
  {
    id: "delete",
    label: "Delete every order",
    stoppedAt: 2,
    result:
      "The person is signed in and owns the chat. The SQL policy still refuses anything that writes, whatever the agent was persuaded to ask for.",
  },
  {
    id: "other-chat",
    label: "Open someone else’s chat",
    stoppedAt: 1,
    result:
      "Being signed in isn’t enough. The app checks who owns the conversation before it loads any of it.",
  },
  {
    id: "expired",
    label: "Use an expired session",
    stoppedAt: 0,
    result:
      "The request is rejected with a 401 before the agent, the model or the database is involved.",
  },
  {
    id: "read",
    label: "Show last month’s orders",
    stoppedAt: null,
    result:
      "Valid session, own conversation, read-only query. This one reaches the database.",
  },
];

function stateOf(index: number, stoppedAt: number | null): GateState {
  if (stoppedAt === null || index < stoppedAt) return "passed";
  return index === stoppedAt ? "stopped" : "waiting";
}

const STATE_LABEL: Record<GateState, string> = {
  passed: "Allowed",
  stopped: "Refused",
  waiting: "Never reached",
};

const STATE_COLOR: Record<GateState, string> = {
  passed: "text-allow",
  stopped: "text-deny",
  waiting: "text-muted-copy",
};

export function AccessGates(): ReactNode {
  const [selectedId, setSelectedId] = useState(REQUESTS[0].id);
  const selected = REQUESTS.find((r) => r.id === selectedId) ?? REQUESTS[0];
  const reachesDatabase = selected.stoppedAt === null;

  return (
    <div className="bg-surface border-rule overflow-hidden rounded-4xl border shadow-sm">
      <div className="grid lg:grid-cols-[18.5rem_1fr]">
        <fieldset className="border-rule bg-foreground/[0.02] border-b p-4 sm:p-5 lg:border-r lg:border-b-0">
          <legend className="sr-only">Choose a request to send</legend>
          <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
            {REQUESTS.map((request) => (
              <label
                key={request.id}
                className={`has-focus-visible:outline-ring flex min-h-11 cursor-pointer items-center rounded-xl px-4 py-2 text-[16px] font-medium transition-colors has-focus-visible:outline-2 ${
                  request.id === selected.id
                    ? "bg-accent-soft text-accent"
                    : "text-body-copy hover:bg-muted"
                }`}
              >
                <input
                  type="radio"
                  name="moonlit-request"
                  value={request.id}
                  checked={request.id === selected.id}
                  onChange={() => setSelectedId(request.id)}
                  className="sr-only"
                />
                {request.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col p-5 pt-9 sm:p-7 sm:pt-12">
          <ol className="grid gap-7 sm:grid-cols-4 sm:gap-4">
            {GATES.map((gate, index) => (
              <Gate
                key={gate.name}
                step={index}
                name={gate.name}
                question={gate.question}
                state={stateOf(index, selected.stoppedAt)}
              />
            ))}
            <li className="flex items-center gap-4 sm:block">
              <DatabaseGlyph active={reachesDatabase} />
              <div className="sm:mt-4">
                <p className="text-[16px] font-semibold">Database</p>
                <p
                  className={`text-[14px] font-semibold ${reachesDatabase ? "text-allow" : "text-muted-copy"}`}
                >
                  {reachesDatabase ? "Query runs" : "Never reached"}
                </p>
              </div>
            </li>
          </ol>
          <p
            aria-live="polite"
            className="border-rule text-body-copy mt-6 min-h-[6.5rem] border-t pt-5 text-[17px] leading-[1.55] sm:min-h-[5.5rem]"
          >
            {selected.result}
          </p>
        </div>
      </div>
    </div>
  );
}

function Gate({
  step,
  name,
  question,
  state,
}: {
  step: number;
  name: string;
  question: string;
  state: GateState;
}): ReactNode {
  return (
    <li
      className="gate flex items-center gap-4 sm:block"
      data-state={state}
      style={{ "--step": step } as React.CSSProperties}
    >
      <svg
        viewBox="0 0 72 48"
        className={`h-12 w-18 shrink-0 overflow-visible transition-colors duration-300 ${STATE_COLOR[state]}`}
        aria-hidden="true"
      >
        <path
          d="M0 46H72"
          stroke="var(--rule)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="5" y="18" width="8" height="28" rx="2" fill="currentColor" />
        <rect
          x="60"
          y="26"
          width="5"
          height="20"
          rx="2"
          fill="currentColor"
          opacity="0.45"
        />
        <rect
          className="gate-arm"
          x="9"
          y="21"
          width="55"
          height="6"
          rx="3"
          fill="currentColor"
        />
      </svg>
      <div className="sm:mt-4">
        <p className="text-[16px] font-semibold">{name}</p>
        <p className="text-muted-copy text-[14px] leading-snug sm:min-h-10">
          {question}
        </p>
        <p className={`mt-0.5 text-[14px] font-semibold ${STATE_COLOR[state]}`}>
          {STATE_LABEL[state]}
        </p>
      </div>
    </li>
  );
}

function DatabaseGlyph({ active }: { active: boolean }): ReactNode {
  return (
    <svg
      viewBox="0 0 72 48"
      className={`h-12 w-18 shrink-0 transition-colors duration-300 ${active ? "text-allow" : "text-muted-copy"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      aria-hidden="true"
    >
      <ellipse cx="30" cy="10" rx="21" ry="7" />
      <path d="M9 10v28c0 4 9.4 7 21 7s21-3 21-7V10" />
      <path d="M9 24c0 4 9.4 7 21 7s21-3 21-7" />
    </svg>
  );
}
