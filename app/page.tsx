import Image from "next/image";
import Link from "next/link";
import { getBio } from "@/lib/content";

const TEXT_LINKS: Record<string, { href: string; external: boolean }> = {
  "QP Quintet": { href: "https://qpquintet.ca", external: true },
  "Machhli Baba Fries": { href: "https://machhlibabafries.com/", external: true },
  "For My Students": { href: "/for-my-students", external: false },
};

const TEXT_LINK_PATTERN = new RegExp(
  `(${Object.keys(TEXT_LINKS)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "g",
);

function renderWithTextLinks(text: string) {
  return text.split(TEXT_LINK_PATTERN).map((part, index) => {
    const link = TEXT_LINKS[part];
    if (!link) {
      return <span key={index}>{part}</span>;
    }
    if (link.external) {
      return (
        <a
          key={index}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          {part}
        </a>
      );
    }
    return (
      <Link key={index} href={link.href} className="text-accent hover:underline">
        {part}
      </Link>
    );
  });
}

export default function Home() {
  const [firstParagraph, ...restParagraphs] = getBio().paragraphs;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-20 sm:py-28">
      <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-12">
        <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-full ring-1 ring-foreground/10 sm:h-80 sm:w-80">
          <Image
            src="/images/alokesh-portrait.jpg"
            alt="Alokesh Banerjee"
            fill
            sizes="(min-width: 640px) 320px, 256px"
            priority
            className="object-cover"
            style={{ objectPosition: "center 10%" }}
          />
        </div>
        <div className="flex flex-col gap-3 text-center sm:text-left">
          <h1 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">
            Alokesh Banerjee
          </h1>
          <p className="text-lg font-medium text-accent">
            Brand builder, innovator, entrepreneur, and educator
          </p>
          <p className="max-w-md text-lg leading-8 text-foreground/90">
            {renderWithTextLinks(firstParagraph)}
          </p>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-6 sm:mt-20">
        {restParagraphs.map((paragraph, index) => (
          <p key={index} className="text-lg leading-8 text-foreground/90">
            {renderWithTextLinks(paragraph)}
          </p>
        ))}
      </div>
    </main>
  );
}
