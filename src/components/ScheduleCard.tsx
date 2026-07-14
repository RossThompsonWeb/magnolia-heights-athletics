import type { ScheduleEvent } from "@/data/types";
import { formatShortDate } from "@/data/schedules";

interface ScheduleCardProps {
  event: ScheduleEvent;
  showResult?: boolean;
}

function HomeAwayBadge({ type }: { type: ScheduleEvent["homeAway"] }) {
  const styles = {
    Home: "bg-crimson text-white",
    Away: "bg-navy text-white",
    Neutral: "bg-gray-medium text-gray-dark",
  };

  return (
    <span
      className={`rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${styles[type]}`}
    >
      {type}
    </span>
  );
}

export function ScheduleCard({ event, showResult = false }: ScheduleCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson">
            {event.sport}
          </span>
          <HomeAwayBadge type={event.homeAway} />
        </div>
        <p className="font-display text-lg font-bold text-navy">
          vs. {event.opponent}
        </p>
        <p className="mt-1 text-sm text-gray-dark">
          {formatShortDate(event.date)} · {event.time}
        </p>
        <p className="text-sm text-gray-dark">{event.location}</p>
      </div>
      {showResult && event.result && (
        <div className="rounded-lg bg-gray-light px-4 py-2 text-center">
          <p className="text-xs font-bold uppercase text-gray-dark">Result</p>
          <p className="font-display text-xl font-bold text-navy">
            {event.result}
          </p>
        </div>
      )}
    </div>
  );
}
