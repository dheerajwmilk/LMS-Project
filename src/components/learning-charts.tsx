"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const week = [
  { day: "Mon", minutes: 16 },
  { day: "Tue", minutes: 24 },
  { day: "Wed", minutes: 12 },
  { day: "Thu", minutes: 33 },
  { day: "Fri", minutes: 22 },
  { day: "Sat", minutes: 40 },
  { day: "Sun", minutes: 18 },
];

export function ActivityChart() {
  return (
    <div>
      <div className="mb-4 flex items-baseline gap-2">
        <strong className="text-3xl font-semibold tracking-tight">
          2h 45m
        </strong>
        <span className="text-xs text-muted-foreground">this week</span>
      </div>
      <div
        className="h-[150px] w-full min-w-0"
        role="img"
        aria-label="Sample learning minutes: Monday 16, Tuesday 24, Wednesday 12, Thursday 33, Friday 22, Saturday 40, Sunday 18."
      >
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart
            data={week}
            margin={{ top: 6, right: 0, left: -24, bottom: 0 }}
            barSize={22}
          >
            <CartesianGrid
              vertical={false}
              stroke="#edf0f4"
              strokeDasharray="3 4"
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8a94a6", fontSize: 10 }}
              tickMargin={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, 60]}
              ticks={[0, 30, 60]}
              tick={{ fill: "#a0a9b7", fontSize: 10 }}
            />
            <Tooltip
              cursor={{ fill: "#f3f6fb", radius: 6 }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e8edf3",
                fontSize: 12,
                boxShadow: "0 8px 24px #14234810",
              }}
              formatter={(value) => [`${value} min`, "Learning time"]}
            />
            <Bar
              dataKey="minutes"
              radius={[5, 5, 2, 2]}
              isAnimationActive={false}
            >
              {week.map((day, index) => (
                <Cell
                  key={day.day}
                  fill={
                    index === 3
                      ? "#4361ee"
                      : index === 5
                        ? "#a4b3ff"
                        : "#e1e7fc"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs">
        <Badge
          variant="secondary"
          className="gap-1 bg-emerald-50 text-emerald-700"
        >
          <TrendingUp className="size-3" />
          Keep showing up
        </Badge>
        <span className="text-muted-foreground">Every minute counts.</span>
      </div>
    </div>
  );
}

export function ProgressChart({
  done,
  total,
}: {
  done: number;
  total: number;
}) {
  const data = [
    { name: "Completed", value: done },
    { name: "Remaining", value: Math.max(0, total - done) },
  ];
  return (
    <div
      className="relative size-[150px] shrink-0"
      role="img"
      aria-label={`${done} of ${total} lessons complete`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={total ? data : [{ name: "No lessons", value: 1 }]}
            dataKey="value"
            innerRadius={54}
            outerRadius={70}
            startAngle={90}
            endAngle={-270}
            paddingAngle={total && done > 0 && done < total ? 5 : 0}
            cornerRadius={5}
            stroke="none"
            isAnimationActive={false}
          >
            {(total ? data : [null]).map((_, index) => (
              <Cell
                key={index}
                fill={total && index === 0 ? "#4361ee" : "#edf1fb"}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div>
          <strong className="text-3xl font-semibold tracking-tight">
            {done}
          </strong>
          <span className="ml-1 text-sm text-slate-400">/{total}</span>
        </div>
        <span className="mt-1 text-[11px] text-muted-foreground">
          lessons finished
        </span>
      </div>
    </div>
  );
}
