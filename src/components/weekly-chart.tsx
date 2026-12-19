"use client";

/* Sample learning minutes for the demo week, drawn against the student's daily goal. */
const week = [
  { day: "Mon", minutes: 16 },
  { day: "Tue", minutes: 24 },
  { day: "Wed", minutes: 12 },
  { day: "Thu", minutes: 33 },
  { day: "Fri", minutes: 22 },
  { day: "Sat", minutes: 40 },
  { day: "Sun", minutes: 18 },
];
const SCALE = 60;

function formatMinutes(total: number) {
  const hours = Math.floor(total / 60);
  return hours ? `${hours}h ${total % 60}m` : `${total}m`;
}

export function WeeklyChart({ goal, compact = false }: { goal: number; compact?: boolean }) {
  const todayIndex = compact ? 5 : (new Date().getDay() + 6) % 7;
  const days = week.map((item, index) => ({ ...item, minutes: index <= todayIndex ? item.minutes : null }));
  const logged = days.filter((d) => d.minutes !== null) as { day: string; minutes: number }[];
  const total = logged.reduce((sum, d) => sum + d.minutes, 0);
  const onGoal = logged.filter((d) => d.minutes >= goal).length;
  const goalTop = 100 - (Math.min(goal, SCALE) / SCALE) * 100;
  return (
    <div className={`weekly ${compact ? "weekly-compact" : ""}`}>
      <div className="weekly-figures">
        <div>
          <strong>{formatMinutes(total)}</strong>
          <span>learned this week</span>
        </div>
        <div>
          <strong>{onGoal} of {logged.length}</strong>
          <span>days on your {goal} min goal</span>
        </div>
      </div>
      <div
        className="weekly-plot"
        role="img"
        aria-label={`Sample learning minutes: ${logged.map((d) => `${d.day} ${d.minutes}`).join(", ")}. Daily goal ${goal} minutes.`}
      >
        <div className="weekly-grid" aria-hidden="true">
          {[60, 30, 0].map((tick) => (
            <span key={tick} style={{ top: `${100 - (tick / SCALE) * 100}%` }}><i>{tick}</i></span>
          ))}
        </div>
        <div className="weekly-goal" style={{ top: `${goalTop}%` }} aria-hidden="true"><span>Goal {goal}m</span></div>
        <div className="weekly-bars">
          {days.map((d, index) => (
            <div key={d.day} className={`weekly-col ${index === todayIndex ? "is-today" : ""}`}>
              <div className="weekly-bar-area">
                {d.minutes === null ? (
                  <span className="weekly-bar is-empty" />
                ) : (
                  <span
                    className={`weekly-bar ${d.minutes >= goal ? "is-met" : ""}`}
                    style={{ height: `${(Math.min(d.minutes, SCALE) / SCALE) * 100}%` }}
                  >
                    <em>{d.minutes}</em>
                  </span>
                )}
              </div>
              <span className="weekly-day">{index === todayIndex ? "Today" : d.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
