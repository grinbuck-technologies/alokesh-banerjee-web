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
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <Image
          src="/images/alokesh-portrait.jpg"
          alt="Alokesh Banerjee"
          width={240}
          height={240}
          priority
          className="h-48 w-48 shrink-0 rounded-2xl object-cover ring-1 ring-foreground/10 sm:h-56 sm:w-56"
        />
        <p className="text-lg leading-8 text-foreground/90">
          {renderWithVentureLinks(firstParagraph)}
        </p>
      </div>
      {restParagraphs.map((paragraph, index) => (
        <p key={index} className="text-lg leading-8 text-foreground/90">
          {renderWithVentureLinks(paragraph)}
        </p>
      ))}
    </main>
  );
}
