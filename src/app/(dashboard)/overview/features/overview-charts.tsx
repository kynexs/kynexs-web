"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { OverviewChartPoint } from "@/types/overview";

const areaConfig = {
  count: {
    label: "Players",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const ageConfig = {
  count: {
    label: "Players",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

function EmptyChart({ label }: { label: string }) {
  return (
    <p className="flex aspect-video items-center justify-center text-sm text-muted-foreground">
      {label}
    </p>
  );
}

export default function OverviewCharts({
  playersByArea,
  playersByAge,
}: {
  playersByArea: OverviewChartPoint[];
  playersByAge: OverviewChartPoint[];
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="bg-surface-100/80">
        <CardHeader className="pb-2">
          <CardDescription className="font-heading text-xs font-semibold tracking-[0.2em] text-lime uppercase">
            Players by area
          </CardDescription>
          <CardTitle className="font-display text-xl font-extrabold tracking-tight">
            Where players come from
          </CardTitle>
        </CardHeader>
        <CardContent>
          {playersByArea.length === 0 ? (
            <EmptyChart label="No player area data yet." />
          ) : (
            <ChartContainer config={areaConfig} className="aspect-auto h-[260px] w-full">
              <BarChart
                accessibilityLayer
                data={playersByArea}
                margin={{ left: 4, right: 8, top: 8, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  interval={0}
                  angle={playersByArea.length > 6 ? -35 : 0}
                  textAnchor={playersByArea.length > 6 ? "end" : "middle"}
                  height={playersByArea.length > 6 ? 64 : 32}
                  tickFormatter={(value: string) =>
                    value.length > 10 ? `${value.slice(0, 10)}…` : value
                  }
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  width={32}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Bar
                  dataKey="count"
                  fill="var(--color-count)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      <Card className="bg-surface-100/80">
        <CardHeader className="pb-2">
          <CardDescription className="font-heading text-xs font-semibold tracking-[0.2em] text-lime uppercase">
            Players by age
          </CardDescription>
          <CardTitle className="font-display text-xl font-extrabold tracking-tight">
            Age distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          {playersByAge.length === 0 ? (
            <EmptyChart label="No player age data yet." />
          ) : (
            <ChartContainer config={ageConfig} className="aspect-auto h-[260px] w-full">
              <BarChart
                accessibilityLayer
                data={playersByAge}
                margin={{ left: 4, right: 8, top: 8, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  width={32}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      labelFormatter={(value) => `Age ${String(value)}`}
                    />
                  }
                />
                <Bar
                  dataKey="count"
                  fill="var(--color-count)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
