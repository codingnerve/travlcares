import { Info } from "lucide-react";
import { airline } from "@/content/airline";
import { brand } from "@/config/site";

/**
 * Must stay visible wherever JetBlue routes or call buttons appear together,
 * so visitors never mistake this site or phone line for the airline's own.
 */
export function AirlineNotice({ className = "" }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex gap-3 border-l-4 border-sun-400 bg-sun-100 p-4 text-sm leading-relaxed text-navy-900 ${className}`}
    >
      <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p>
        <strong>
          {brand.name} is an independent travel service, not {airline.name}.
        </strong>{" "}
        We are not affiliated with or endorsed by {airline.name}, and our phone
        line is not airline customer service. To deal with the airline directly,
        visit{" "}
        <a
          href={airline.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-4"
        >
          jetblue.com
        </a>
        .
      </p>
    </div>
  );
}
