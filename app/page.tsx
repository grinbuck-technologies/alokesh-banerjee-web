import Footer from "@/components/Footer";
import { getBio } from "@/lib/content";

export default function Home() {
  const { paragraphs } = getBio();

  return (
    <>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-24">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-lg leading-8 text-foreground/90">
            {paragraph}
            {index === 2 && (
              <>
                {" "}
                <a
                  href="https://qpquintet.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  QPQuintet
                </a>
                {" · "}
                <a
                  href="https://machhlibabafries.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Machhli Baba Fries
                </a>
              </>
            )}
          </p>
        ))}
      </main>
      <Footer />
    </>
  );
}
