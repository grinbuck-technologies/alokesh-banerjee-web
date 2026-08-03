import Footer from "@/components/Footer";
import { getBio } from "@/lib/content";

export default function Home() {
  const { paragraphs } = getBio();

  return (
    <>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-24">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-lg leading-8 text-zinc-800 dark:text-zinc-200">
            {paragraph}
          </p>
        ))}
      </main>
      <Footer />
    </>
  );
}
