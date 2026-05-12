import React, { useEffect, useState } from "react";
import "./App.css";

export default function StudyRoutineApp() {
  const schedule = [
    {
      time: "5:30 – 6:00 AM",
      subject: "Quick Revision",
      task: "Formulas + Vocabulary",
    },
    {
      time: "6:30 – 9:00 AM",
      subject: "Coaching/Class",
      task: "Focus properly in class",
    },
    {
      time: "9:00 – 10:00 AM",
      subject: "Breakfast + Rest",
      task: "Relax mind",
    },
    {
      time: "10:00 – 11:00 AM",
      subject: "Lunch / Personal Time",
      task: "Eat & Refresh",
    },
    {
      time: "11:00 – 1:00 PM",
      subject: "Maths",
      task: "Arithmetic + DI Practice",
    },
    { time: "1:00 – 1:30 PM", subject: "Break", task: "Rest / Walk" },
    {
      time: "1:30 – 3:00 PM",
      subject: "Reasoning",
      task: "Puzzle + Logical Questions",
    },
    {
      time: "3:00 – 3:30 PM",
      subject: "Current Affairs",
      task: "News + Banking Awareness",
    },
    {
      time: "4:00 – 5:30 PM",
      subject: "English",
      task: "Grammar + Vocabulary + RC",
    },
    {
      time: "6:00 – 7:30 PM",
      subject: "Mock Test",
      task: "Sectional / Full Mock",
    },
    {
      time: "8:30 – 9:30 PM",
      subject: "Revision",
      task: "Maths + English Revision",
    },
  ];

  const rules = [
    "Practice daily with consistency",
    "Analyze mock test mistakes",
    "Revise formulas and vocabulary",
    "Avoid distractions while studying",
    "Sleep properly and stay healthy",
  ];

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [doneItems, setDoneItems] = useState(() =>
    schedule.map(() => false)
  );

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = () => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const toggleDone = (index) => {
    setDoneItems((prev) =>
      prev.map((value, itemIndex) =>
        itemIndex === index ? !value : value
      )
    );
  };

  return (
    <div className="page">
      <div className="credit credit-top">Made by Jenit Khumukcham</div>
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">StudySteady Planner</p>
          <h1>Banking and SSC Study Routine</h1>
          <p className="subtitle">
            Build consistency with focused blocks, smart breaks, and quick
            reviews.
          </p>
          <div className="hero-meta">
            <span className="pill">{schedule.length} sessions</span>
            <span className="pill">Focus first</span>
            <span className="pill">Daily review</span>
          </div>
        </div>

        <div className="hero-card">
          <div className="timer-card">
            <div className="timer-header">
              <div>
                <h2>Focus Timer</h2>
                <p className="muted">Track any study block.</p>
              </div>
              <span className={`status ${isRunning ? "running" : "paused"}`}>
                {isRunning ? "Running" : "Paused"}
              </span>
            </div>

            <div className="timer-display" aria-live="polite">
              {formatTime()}
            </div>

            <div className="timer-controls">
              <button
                onClick={() => setIsRunning(true)}
                className="btn btn-start"
                disabled={isRunning}
                type="button"
              >
                Start
              </button>
              <button
                onClick={() => setIsRunning(false)}
                className="btn btn-pause"
                disabled={!isRunning}
                type="button"
              >
                Pause
              </button>
              <button
                onClick={resetTimer}
                className="btn btn-reset"
                type="button"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="timer-footer">
            <span className="timer-pill">Goal: 90 to 120 min blocks</span>
            <span className="timer-pill">Short break after each block</span>
          </div>
        </div>
      </header>

      <section className="schedule">
        <div className="section-head">
          <h2>Today&#39;s Schedule</h2>
          <p className="muted">Follow the flow and tap Done after each block.</p>
        </div>

        <div className="schedule-grid">
          {schedule.map((item, index) => {
            const isDone = doneItems[index];
            return (
              <article
                key={`${item.time}-${item.subject}`}
                className={`schedule-item ${isDone ? "is-done" : ""}`}
                style={{ "--delay": `${index * 80}ms` }}
              >
                <div className="schedule-main">
                  <span className="schedule-time">{item.time}</span>
                  <h3>{item.subject}</h3>
                  <p>{item.task}</p>
                </div>
                <button
                  className={`done-btn ${isDone ? "done" : ""}`}
                  type="button"
                  onClick={() => toggleDone(index)}
                  aria-pressed={isDone}
                >
                  {isDone ? "Undo" : "Done"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rules">
        <div className="section-head">
          <h2>Daily Success Rules</h2>
          <p className="muted">Small actions repeated daily create results.</p>
        </div>
        <div className="rules-grid">
          {rules.map((rule, index) => (
            <div className="rule-card" key={rule}>
              <span className="rule-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>{rule}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
