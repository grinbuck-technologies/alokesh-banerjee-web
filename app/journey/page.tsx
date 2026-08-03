import { getJourney } from "@/lib/content";
import { JourneyTimeline } from "@/components/JourneyTimeline";

export default function JourneyPage() {
  const entries = getJourney();
  const education = entries.filter((entry) => entry.type === "education");
  const career = entries.filter((entry) => entry.type === "career");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-20">
      <h1 className="font-serif text-3xl font-semibold text-foreground">Journey</h1>

      <div className="mt-12">
        <JourneyTimeline entries={education} />
      </div>

      <p className="my-14 border-l-2 border-accent/40 pl-6 text-lg italic leading-8 text-foreground/80">
        Chemistry and polymers taught me how things are built. Business school taught me how
        they&apos;re sold. Everything after was putting the two together.
      </p>

      <JourneyTimeline entries={career} />
    </main>
  );
}
