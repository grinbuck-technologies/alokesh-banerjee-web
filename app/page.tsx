import Image from "next/image";
import { getBio } from "@/lib/content";

const VENTURE_LINKS: Record<string, string> = {
  QPQuintet: "https://qpquintet.ca",
  "Machhli Baba Fries": "https://machhlibabafries.com/",
};

const VENTURE_PATTERN = new RegExp(
  `(${Object.keys(VENTURE_LINKS)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "g",
);

function renderWithVentureLinks(text: string) {
  return text.split(VENTURE_PATTERN).map((part, index) =>
    VENTURE_LINKS[part] ? (
      <a
        key={index}
        href={VENTURE_LINKS[part]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent hover:underline"
      >
        {part}
      </a>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

export default function Home() {
  const [firstParagraph, ...restParagraphs] = getBio().paragraphs;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-20 sm:py-28">
      <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-12">
        <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-full ring-1 ring-foreground/10 sm:h-72 sm:w-72">
          <Image
            src="/images/alokesh-portrait.jpg"
            alt="Alokesh Banerjee"
            fill
            sizes="(min-width: 640px) 288px, 224px"
            priority
            className="object-cover"
            style={{ objectPosition: "center 20%" }}
          />
        </div>
        <div className="flex flex-col gap-3 text-center sm:text-left">
          <h1 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">
            Alokesh Banerjee
          </h1>
          <p className="text-lg font-medium text-accent">
            Marketing executive, entrepreneur, and educator
          </p>
          <p className="max-w-md text-lg leading-8 text-foreground/90">
            {renderWithVentureLinks(firstParagraph)}
          </p>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-6 sm:mt-20">
        {restParagraphs.map((paragraph, index) => (
          <p key={index} className="text-lg leading-8 text-foreground/90">
            {renderWithVentureLinks(paragraph)}
          </p>
        ))}
      </div>
    </main>
  );
}
