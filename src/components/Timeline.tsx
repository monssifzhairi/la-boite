export interface TimelineEvent {
  titre: string;
  description?: string;
}

interface TimelineProps {
  evenements: TimelineEvent[];
}

/** Frise chronologique des événements d'un chapitre. */
export default function Timeline({ evenements }: TimelineProps) {
  return (
    <ol className="relative space-y-6 border-l-2 border-bordure pl-6">
      {evenements.map((event, index) => (
        <li key={`${event.titre}-${index}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-or bg-ivoire"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bordeaux" />
          </span>
          <p className="font-display text-lg font-semibold text-bordeaux">{event.titre}</p>
          {event.description ? <p className="mt-1 text-encre-doux">{event.description}</p> : null}
        </li>
      ))}
    </ol>
  );
}
