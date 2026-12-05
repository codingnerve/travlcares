"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Car, Plane } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import {
  airports,
  origins,
  routeDuration,
  routeId,
  routeMiles,
  routes,
  ROUTES_REVIEWED,
  type AirportCode,
  type Route,
} from "@/content/airline";

/* Simple equirectangular projection covering the listed airports. */
const W = 1000;
const H = 640;
const x = (lon: number) => ((lon + 128) / 138) * W;
const y = (lat: number) => ((62 - lat) / 52) * H;

/** Label offsets keep neighbouring airport codes from overlapping. */
const label: Record<AirportCode, [number, number, "start" | "middle" | "end"]> = {
  JFK: [-10, 4, "end"],
  BOS: [4, -12, "middle"],
  FLL: [12, 2, "start"],
  MCO: [-11, 0, "end"],
  LAX: [0, 24, "middle"],
  SFO: [0, -13, "middle"],
  SJU: [-2, 24, "middle"],
  CUN: [-10, 14, "end"],
  MBJ: [-4, 25, "middle"],
  PUJ: [12, -6, "start"],
  LHR: [-8, -10, "end"],
  CDG: [0, 24, "middle"],
  AMS: [6, -11, "middle"],
};

function arc(r: Route) {
  const a = airports[r.from];
  const b = airports[r.to];
  const [x1, y1, x2, y2] = [x(a.lon), y(a.lat), x(b.lon), y(b.lat)];
  const lift = Math.hypot(x2 - x1, y2 - y1) * 0.22;
  return `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - lift} ${x2} ${y2}`;
}

export function RouteExplorer() {
  const [origin, setOrigin] = useState<AirportCode | "all">("JFK");
  const [selectedId, setSelectedId] = useState("JFK-LAX");

  const visible = routes.filter((r) => origin === "all" || r.from === origin);
  const selected = visible.find((r) => routeId(r) === selectedId) ?? visible[0];
  const from = airports[selected.from];
  const to = airports[selected.to];
  const onMap = new Set(visible.flatMap((r) => [r.from, r.to]));

  return (
    <div>
      <div role="group" aria-label="Filter routes by departure city" className="flex flex-wrap gap-2">
        {(["all", ...origins] as const).map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={origin === code}
            onClick={() => setOrigin(code)}
            className="min-h-11 rounded-full border border-navy-900 px-5 text-[0.9375rem] font-bold text-navy-900 hover:bg-brand-50 aria-pressed:bg-navy-900 aria-pressed:text-white"
          >
            {code === "all" ? "All cities" : `${airports[code].city} (${code})`}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="on-dark flex items-center overflow-x-auto rounded-lg bg-navy-950 lg:col-span-8">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Route map. Highlighted: ${from.city} to ${to.city}.`}
            className="block h-auto w-full min-w-[34rem]"
          >
            <g stroke="#fff" strokeOpacity="0.07">
              {[-120, -100, -80, -60, -40, -20, 0].map((lon) => (
                <path key={lon} d={`M${x(lon)} 0V${H}`} />
              ))}
              {[20, 30, 40, 50].map((lat) => (
                <path key={lat} d={`M0 ${y(lat)}H${W}`} />
              ))}
            </g>
            <g fill="#9db4cb" fillOpacity="0.5" fontSize="15" fontWeight="700" letterSpacing="4">
              <text x={x(-104)} y={y(46)}>NORTH AMERICA</text>
              <text x={x(-48)} y={y(30)}>ATLANTIC OCEAN</text>
              <text x={x(-9)} y={y(40)}>EUROPE</text>
            </g>

            <g fill="none">
              {visible.map((r) => (
                <path
                  key={routeId(r)}
                  d={arc(r)}
                  stroke="#2c83c6"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                  className="cursor-pointer"
                  onClick={() => setSelectedId(routeId(r))}
                />
              ))}
              <path d={arc(selected)} stroke="#f4b942" strokeWidth="3.5" strokeLinecap="round" />
            </g>

            {(Object.keys(airports) as AirportCode[])
              .filter((code) => onMap.has(code))
              .map((code) => {
                const a = airports[code];
                const [dx, dy, anchor] = label[code];
                const active = code === selected.from || code === selected.to;
                return (
                  <g key={code}>
                    <circle cx={x(a.lon)} cy={y(a.lat)} r={active ? 7 : 4.5} fill={active ? "#f4b942" : "#fff"} />
                    <text
                      x={x(a.lon) + dx}
                      y={y(a.lat) + dy}
                      textAnchor={anchor}
                      fontSize={active ? 18 : 14}
                      fontWeight="800"
                      fill={active ? "#f8cd75" : "#c3d3e2"}
                    >
                      {code}
                    </text>
                  </g>
                );
              })}
          </svg>
        </div>

        <div aria-live="polite" className="flex flex-col overflow-hidden border border-line bg-white lg:col-span-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
            <Image
              src={to.image}
              alt={`${to.city} (${selected.to})`}
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
            <p className="absolute bottom-3 left-5 text-xs font-bold uppercase tracking-widest text-white">
              {selected.region}
            </p>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="flex items-center gap-3 font-display text-3xl font-extrabold text-navy-900">
              {selected.from}
              <Plane className="size-6 rotate-45 text-brand-600" aria-hidden="true" />
              <span className="sr-only">to</span>
              {selected.to}
            </h3>
            <p className="mt-1 font-semibold">
              {from.city} to {to.city}
            </p>
            <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
              {[
                ["Departs", from.name],
                ["Arrives", to.name],
                ["Distance", `About ${routeMiles(selected).toLocaleString("en-US")} miles`],
                ["Flight time", `Roughly ${routeDuration(selected)} (estimate)`],
                ["Premium cabin", selected.mint ? "Mint offered on this route" : "Check at time of booking"],
                ["Season", selected.season ?? "Check dates when booking"],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">{term}</dt>
                  <dd className="text-right font-semibold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto space-y-3 pt-6">
              <CallButton location={`route-${routeId(selected)}`} label="Call About This Route" className="w-full" />
              <Link
                href="/cabs"
                className="flex min-h-11 items-center justify-center gap-2 font-bold text-brand-600 hover:text-brand-700"
              >
                <Car className="size-4" aria-hidden="true" />
                Need an airport cab too?
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <li key={routeId(r)} className="border border-line bg-white">
            <button
              type="button"
              aria-pressed={r === selected}
              onClick={() => setSelectedId(routeId(r))}
              className="flex size-full min-h-16 items-center justify-between gap-3 px-4 py-3 text-left hover:bg-brand-50 aria-pressed:bg-brand-100"
            >
              <span>
                <span className="block font-bold text-navy-900">
                  {airports[r.from].city} → {airports[r.to].city}
                </span>
                <span className="block text-sm text-muted">
                  {r.from}–{r.to} · {routeDuration(r)}
                </span>
              </span>
              {(r.season || r.mint) && (
                <span className="shrink-0 rounded-full bg-aqua-100 px-2.5 py-0.5 text-xs font-bold text-navy-900">
                  {r.season ? "Seasonal" : "Mint"}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-muted">
        Selected nonstop routes, reviewed {ROUTES_REVIEWED}. This is not a live
        schedule: routes and seasons change, distances and times are estimates,
        and availability must be confirmed for your dates.
      </p>
    </div>
  );
}
