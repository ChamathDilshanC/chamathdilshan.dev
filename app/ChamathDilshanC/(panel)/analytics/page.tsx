/**
 * @file page.tsx
 * @description Visitor analytics from the first-party collector: range filters
 * with comparison, headline numbers, a daily trend with a table twin, and
 * ranked breakdowns. Only recorded events are shown; an empty store says so.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/shadcn/table";
import { useState } from "react";
import useSWR from "swr";
import { Chart } from "@/components/admin/charts/line-chart";
import { Stat } from "@/components/admin/stat";
import { Button, Card, EmptyState, ErrorBanner, Input, PageHeader, Spinner, Switch } from "@/components/admin/ui";
import { errorMessage } from "@/lib/admin/api";
import { change, colomboDate, duration, rangeDates, type AnalyticsReport, type Ranked, type RangeKey } from "@/lib/admin/operations";

const RANGES: Array<{ key: RangeKey; label: string }> = [
  { key: "today", label: "Today" },
  { key: "7", label: "7 days" },
  { key: "30", label: "30 days" },
  { key: "90", label: "90 days" },
  { key: "custom", label: "Custom" },
];

const METRICS = [
  { key: "views", label: "Page views" },
  { key: "visitors", label: "Visitors" },
  { key: "sessions", label: "Sessions" },
] as const;

const shortDay = (day: string) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

const countryName = (code: string) => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
};

function Breakdown({ title, rows, empty, format = (label: string) => label }: { title: string; rows: Ranked[]; empty: string; format?: (label: string) => string }) {
  const max = Math.max(1, ...rows.map((row) => row.count));
  return (
    <Card title={title}>
      {rows.length === 0 ? (
        <p className="text-[13px] text-black-a60">{empty}</p>
      ) : (
        <ol className="flex flex-col gap-2.5">
          {rows.map((row) => (
            <li key={row.label} className="flex flex-col gap-1">
              <span className="flex items-baseline justify-between gap-3 text-[13px]">
                <span className="truncate" title={format(row.label)}>{format(row.label)}</span>
                <span className="flex-none font-medium tabular-nums">{row.count.toLocaleString("en")}</span>
              </span>
              <span aria-hidden className="block h-1.5 rounded-r-[4px] bg-(--admin-series)" style={{ width: `${(row.count / max) * 100}%` }} />
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

export default function AnalyticsPage() {
  const [now] = useState(() => new Date());
  const [range, setRange] = useState<RangeKey>("30");
  const [custom, setCustom] = useState(() => rangeDates("30", now));
  const [compare, setCompare] = useState(true);
  const [metric, setMetric] = useState<(typeof METRICS)[number]["key"]>("views");

  const dates = range === "custom" ? custom : rangeDates(range, now);
  const valid = Boolean(dates.start && dates.end && dates.start <= dates.end);
  const { data, error, isLoading } = useSWR<AnalyticsReport>(
    valid ? `/api/admin/analytics?start=${dates.start}&end=${dates.end}&compare=${compare}` : null,
    { keepPreviousData: true },
  );

  const totals = data?.totals;
  const previous = data?.previous ?? undefined;
  const delta = (key: keyof AnalyticsReport["totals"]) => (compare && totals ? change(totals[key], previous?.[key]) : null);

  return (
    <>
      <PageHeader title="Analytics" description="Anonymous visits to the public site, counted by its own API. Days are Sri Lanka time." />

      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Date range" className="flex flex-wrap gap-1">
          {RANGES.map((option) => (
            <Button key={option.key} size="sm" variant={range === option.key ? "primary" : "secondary"} aria-pressed={range === option.key} onClick={() => setRange(option.key)}>
              {option.label}
            </Button>
          ))}
        </div>
        {range === "custom" ? (
          <div className="flex items-center gap-2 text-[13px]">
            <Input type="date" aria-label="From" max={custom.end} value={custom.start} onChange={(e) => setCustom({ ...custom, start: e.target.value })} className="w-40" />
            <span>to</span>
            <Input type="date" aria-label="To" max={colomboDate(now)} value={custom.end} onChange={(e) => setCustom({ ...custom, end: e.target.value })} className="w-40" />
          </div>
        ) : null}
        <Switch checked={compare} onChange={setCompare} label="Compare with previous period" />
      </div>

      {!valid ? <ErrorBanner>Choose a start date on or before the end date.</ErrorBanner> : null}
      {error ? <ErrorBanner>{errorMessage(error)}</ErrorBanner> : null}
      {isLoading && !data ? <Spinner /> : null}

      {data && totals ? (
        data.collectingSince === null ? (
          <EmptyState
            title="No visits recorded yet"
            description="Numbers appear after the new site is live and visitors arrive. Your own browser, bots and visitors who ask not to be tracked are never counted."
          />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 l:grid-cols-4">
              <Stat label="Daily unique visitors" value={totals.visitors} delta={delta("visitors")} />
              <Stat label="Page views" value={totals.views} delta={delta("views")} />
              <Stat label="Sessions" value={totals.sessions} delta={delta("sessions")} />
              <Stat label="Average time visible" value={duration(totals.avgEngagementSeconds)} delta={delta("avgEngagementSeconds")} />
              <Stat label="Project views" value={totals.projectViews} delta={delta("projectViews")} />
              <Stat label="Article views" value={totals.articleViews} delta={delta("articleViews")} />
              <Stat label="Contact actions" value={totals.contactActions} delta={delta("contactActions")} detail="Email links and form hand-offs" />
              <Stat label="Outbound clicks" value={totals.outboundClicks} delta={delta("outboundClicks")} />
            </div>

            <Card
              title="Daily trend"
              description={`${shortDay(data.start)} – ${shortDay(data.end)}`}
              actions={
                <div role="group" aria-label="Measure" className="flex gap-1">
                  {METRICS.map((option) => (
                    <Button key={option.key} size="sm" variant={metric === option.key ? "primary" : "ghost"} aria-pressed={metric === option.key} onClick={() => setMetric(option.key)}>
                      {option.label}
                    </Button>
                  ))}
                </div>
              }
            >
              {data.series.length > 1 ? (
                <Chart
                  // A new range or measure starts at its latest day.
                  key={`${data.start}-${data.end}-${metric}`}
                  data={data.series.map((day) => day[metric])}
                  labels={data.series.map((day) => shortDay(day.day))}
                  name={METRICS.find((option) => option.key === metric)?.label}
                  color="var(--admin-series)"
                  width={1200}
                  className="mx-auto"
                />
              ) : (
                <p className="text-[13px] text-black-a60">A trend needs at least two days. Choose a longer range.</p>
              )}
              <details>
                <summary className="cursor-pointer text-[13px] font-medium">Show as a table</summary>
                <div className="mt-3 max-h-72 overflow-auto">
                  <Table className="w-full text-left text-[13px] tabular-nums">
                    <TableHeader className="text-black-a60">
                      <TableRow>
                        <TableHead scope="col" className="py-1.5 font-medium">Day</TableHead>
                        {METRICS.map((option) => (
                          <TableHead key={option.key} scope="col" className="py-1.5 text-right font-medium">{option.label}</TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.series.map((day) => (
                        <TableRow key={day.day} className="border-t border-black-a10">
                          <TableHead scope="row" className="py-1.5 font-normal">{day.day}</TableHead>
                          {METRICS.map((option) => (
                            <TableCell key={option.key} className="py-1.5 text-right">{day[option.key]}</TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </details>
            </Card>

            <div className="grid gap-4 m:grid-cols-2 l:grid-cols-3">
              <Breakdown title="Top pages" rows={data.topPages} empty="No page views in this range." />
              <Breakdown title="Projects" rows={data.projects} empty="No project views." />
              <Breakdown title="Articles" rows={data.articles} empty="No article views." />
              <Breakdown title="Traffic sources" rows={data.sources} empty="No visits." />
              <Breakdown title="Referring sites" rows={data.referrers} empty="No referrers recorded." />
              <Breakdown title="Outbound links" rows={data.outbound} empty="No outbound clicks." />
              <Breakdown title="Devices" rows={data.devices} empty="No visits." />
              <Breakdown title="Browsers" rows={data.browsers} empty="No visits." />
              <Breakdown title="Countries" rows={data.countries} empty="Known only when the host reports it." format={countryName} />
            </div>

            <p className="text-[12px] leading-[1.5] text-black-a60">
              Collected since {data.collectingSince}; kept for {data.retentionDays} days. Visitors are counted with a code that changes daily, so a person returning on another day counts
              again and returning visitors are not reported.
            </p>
          </>
        )
      ) : null}
    </>
  );
}
