"use client";

import { useState } from "react";
import { ArrowRight, Plane } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import {
  airline,
  airports,
  origins,
  routeDuration,
  routeMiles,
  routes,
  type AirportCode,
} from "@/content/airline";

const field =
  "mt-1.5 block min-h-12 w-full rounded-md border border-line bg-white px-3 font-semibold text-navy-900";

/** Homepage quick look-up over the listed routes. Nothing is submitted. */
export function RouteFinder() {
  const [from, setFrom] = useState<AirportCode>("JFK");
  const [to, setTo] = useState<AirportCode>("LAX");

  const options = routes.filter((r) => r.from === from);
  const route = options.find((r) => r.to === to) ?? options[0];

  return (
    <div className="rounded-lg bg-white p-5 text-ink shadow-lift sm:p-7">
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <label className="text-sm font-bold text-navy-900">
          Flying from
          <select
            className={field}
            value={from}
            onChange={(e) => setFrom(e.target.value as AirportCode)}
          >
            {origins.map((code) => (
              <option key={code} value={code}>
                {airports[code].city} ({code})
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-bold text-navy-900">
          Flying to
          <select
            className={field}
            value={route.to}
            onChange={(e) => setTo(e.target.value as AirportCode)}
          >
            {options.map((r) => (
              <option key={r.to} value={r.to}>
                {airports[r.to].city} ({r.to})
              </option>
            ))}
          </select>
        </label>
        <CallButton location="route-finder" label="Call About This Route" size="lg" />
      </div>

      <p
        aria-live="polite"
        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-4 text-sm text-muted"
      >
        <span className="flex items-center gap-2 font-display text-lg font-extrabold text-navy-900">
          {route.from}
          <Plane className="size-4 rotate-45 text-brand-600" aria-hidden="true" />
          <span className="sr-only">to</span>
          {route.to}
        </span>
        <span>About {routeMiles(route).toLocaleString("en-US")} miles</span>
        <span>Roughly {routeDuration(route)} nonstop</span>
        {route.mint && <span className="font-semibold text-aqua-700">Mint offered</span>}
        {route.season && <span className="font-semibold text-navy-900">{route.season}</span>}
        <a
          href="/airlines#routes"
          className="inline-flex items-center gap-1 font-bold text-brand-600 hover:text-brand-700"
        >
          All {airline.name} routes <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
