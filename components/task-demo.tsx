"use client";

import { useState } from "react";
import "./task-demo.css";

type FocusId = "blacksmith" | "scrap";

type DemoState = {
  iron: number;
  copper: number;
  stage: 0 | 1;
  reached: boolean;
  smelt: number;
  scrap: number;
  focus: FocusId;
  listCollapsed: boolean;
  blacksmithCollapsed: boolean;
  scrapCollapsed: boolean;
  blacksmithDone: boolean;
  scrapDone: boolean;
};

type ObjectiveView = {
  id: string;
  label: string;
  complete: boolean;
  optional?: boolean;
  text?: string;
  count?: string;
  progress?: number;
};

type TaskCard = {
  id: FocusId;
  title: string;
  distance?: string;
  stage?: string;
  focused: boolean;
  collapsed: boolean;
  complete: boolean;
  objectives: ObjectiveView[];
};

const INITIAL: DemoState = {
  iron: 8,
  copper: 0,
  stage: 0,
  reached: false,
  smelt: 0,
  scrap: 3,
  focus: "blacksmith",
  listCollapsed: false,
  blacksmithCollapsed: false,
  scrapCollapsed: false,
  blacksmithDone: false,
  scrapDone: false,
};

function statusText(state: DemoState) {
  if (state.focus === "scrap") {
    if (state.scrapDone) return "The scrap run is complete.";
    return `Scrap is ${state.scrap}/5.`;
  }

  if (state.blacksmithDone) return "Blacksmithing is complete. The last stage finished the task.";
  if (state.stage === 0) return `Gather materials. Iron ore is ${state.iron}/10.`;
  if (!state.reached) return "Smelt the ore. Reach the smelter is still open.";
  return `Smelt the ore. Smelt iron is ${state.smelt}/5.`;
}

function actionLabel(state: DemoState) {
  if (state.focus === "scrap") return state.scrapDone ? "Finished" : "Collect scrap";
  if (state.blacksmithDone) return "Finished";
  if (state.stage === 0) return "Mine iron";
  if (!state.reached) return "Reach smelter";
  return "Smelt iron";
}

function isFinished(state: DemoState) {
  return state.focus === "scrap" ? state.scrapDone : state.blacksmithDone;
}

function blacksmithObjectives(state: DemoState): ObjectiveView[] {
  if (state.stage === 0 && !state.blacksmithDone) {
    return [
      {
        id: "iron",
        label: "Iron ore",
        count: `${state.iron}/10`,
        progress: state.iron / 10,
        complete: state.iron >= 10,
      },
      {
        id: "copper",
        label: "Copper ore",
        count: `${state.copper}/10`,
        progress: state.copper / 10,
        optional: true,
        text: "Any grade works.",
        complete: false,
      },
    ];
  }

  return [
    {
      id: "travel",
      label: "Reach the smelter",
      complete: state.reached || state.blacksmithDone,
    },
    {
      id: "smelt",
      label: "Smelt iron",
      count: `${state.smelt}/5`,
      progress: state.smelt / 5,
      complete: state.smelt >= 5,
    },
  ];
}

function cards(state: DemoState): TaskCard[] {
  return [
    {
      id: "blacksmith",
      title: "Blacksmithing",
      stage: state.stage === 0 && !state.blacksmithDone ? "Gather materials" : "Smelt the ore",
      focused: state.focus === "blacksmith",
      collapsed: state.blacksmithCollapsed,
      complete: state.blacksmithDone,
      objectives: blacksmithObjectives(state),
    },
    {
      id: "scrap",
      title: "Scrap run",
      distance: "210m",
      focused: state.focus === "scrap",
      collapsed: state.scrapCollapsed,
      complete: state.scrapDone,
      objectives: [
        {
          id: "scrap",
          label: "Scrap",
          count: `${state.scrap}/5`,
          progress: state.scrap / 5,
          complete: state.scrap >= 5,
        },
      ],
    },
  ];
}

function step(state: DemoState): DemoState {
  if (state.focus === "scrap") {
    if (state.scrapDone) return state;
    const scrap = state.scrap + 1;
    return { ...state, scrap, scrapDone: scrap >= 5 };
  }

  if (state.blacksmithDone) return state;

  if (state.stage === 0) {
    const iron = state.iron + 1;
    return { ...state, iron, stage: iron >= 10 ? 1 : 0 };
  }

  if (!state.reached) return { ...state, reached: true };

  const smelt = state.smelt + 1;
  return { ...state, smelt, blacksmithDone: smelt >= 5 };
}

function focusTask(state: DemoState, id: FocusId): DemoState {
  if (id === "blacksmith") return { ...state, focus: id, blacksmithCollapsed: false };
  return { ...state, focus: id, scrapCollapsed: false };
}

function toggleTask(state: DemoState, id: FocusId): DemoState {
  if (id === "blacksmith") return { ...state, blacksmithCollapsed: !state.blacksmithCollapsed };
  return { ...state, scrapCollapsed: !state.scrapCollapsed };
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 8" aria-hidden="true">
      <path d="M1 1.2 6 6.8 11 1.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 6.2 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function TaskRow({
  task,
  onFocus,
  onToggle,
}: {
  task: TaskCard;
  onFocus: (id: FocusId) => void;
  onToggle: (id: FocusId) => void;
}) {
  const collapsed = task.collapsed;

  return (
    <article
      className={`tp-task${task.focused ? " is-focused" : ""}${collapsed ? " is-collapsed" : ""}${task.complete ? " is-complete" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={task.focused}
      aria-label={`Focus ${task.title}`}
      onClick={() => onFocus(task.id)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onFocus(task.id);
      }}
    >
      <div className="tp-title-row">
        <div className="tp-title-main">
          <span className="tp-title">{task.title}</span>
          {task.distance ? <span className="tp-distance">{task.distance}</span> : null}
        </div>
        <button
          type="button"
          className="tp-chevron"
          aria-label={collapsed ? "Expand task" : "Collapse task"}
          aria-expanded={!collapsed}
          onClick={(event) => {
            event.stopPropagation();
            onToggle(task.id);
          }}
        >
          <Chevron />
        </button>
      </div>
      <div className="tp-body">
        {task.stage ? <p className="tp-phase">{task.stage}</p> : null}
        <ul className="tp-objectives">
          {task.objectives.map((objective) => (
            <li key={objective.id} className={`tp-objective${objective.complete ? " is-complete" : ""}`}>
              <span className="tp-mark">
                <span className="tp-check">
                  <Check />
                </span>
              </span>
              <span className="tp-name">
                {objective.label}
                {objective.optional ? <span className="tp-optional"> Optional</span> : null}
              </span>
              {objective.count ? <span className="tp-fraction">{objective.count}</span> : null}
              {typeof objective.progress === "number" ? (
                <div className="tp-bar">
                  <span style={{ "--p": String(Math.max(0, Math.min(1, objective.progress))) } as React.CSSProperties} />
                </div>
              ) : null}
              {objective.text ? <p className="tp-detail">{objective.text}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function TaskDemo() {
  const [state, setState] = useState<DemoState>(INITIAL);
  const done = isFinished(state);
  const list = cards(state);

  return (
    <div className="tp not-prose">
      <div className="tp-stage">
        <aside className={`tp-tracker${state.listCollapsed ? " is-collapsed" : ""}`} aria-label="Tasks">
          <div className="tp-header">
            <div className="tp-heading">
              <span className="tp-eyebrow">Tasks</span>
              <span className="tp-count">{list.length}</span>
            </div>
            <button
              type="button"
              className="tp-chevron"
              aria-label={state.listCollapsed ? "Expand tasks" : "Collapse tasks"}
              aria-expanded={!state.listCollapsed}
              onClick={() => setState((current) => ({ ...current, listCollapsed: !current.listCollapsed }))}
            >
              <Chevron />
            </button>
          </div>
          <div className="tp-tasks">
            {list.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onFocus={(id) => setState((current) => focusTask(current, id))}
                onToggle={(id) => setState((current) => toggleTask(current, id))}
              />
            ))}
          </div>
        </aside>
        <div className="tp-dock">
          <p className="tp-status" aria-live="polite">
            {statusText(state)}
          </p>
          <div className="tp-actions">
            <button type="button" className="tp-commit" onClick={() => setState(step)} disabled={done}>
              {actionLabel(state)}
            </button>
            <button type="button" className="tp-ghost" onClick={() => setState(INITIAL)}>
              Reset
            </button>
          </div>
        </div>
      </div>
      <p className="tp-note">The white button steps the focused task. Optional copper does not hold the stage.</p>
    </div>
  );
}
