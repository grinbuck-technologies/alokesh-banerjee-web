import Link from "next/link";

const TEXT_LINKS: Record<string, { href: string; external: boolean }> = {
  QPQuintet: { href: "https://qpquintet.ca", external: true },
  "Machhli Baba Fries": { href: "https://machhlibabafries.com/", external: true },
  "For My Students": { href: "/for-my-students", external: false },
};

const TEXT_LINK_PATTERN = new RegExp(
  `(${Object.keys(TEXT_LINKS)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "g",
);

export function renderWithTextLinks(text: string) {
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

export function BioParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="text-lg leading-8 text-foreground/90">
          {renderWithTextLinks(paragraph)}
        </p>
      ))}
    </>
  );
}
