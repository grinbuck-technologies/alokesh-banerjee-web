const EMAIL = "banerjee.alokesh@gmail.com";

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-2xl font-semibold">Contact</h1>
      <a href={`mailto:${EMAIL}`} className="text-lg font-medium text-accent underline">
        {EMAIL}
      </a>
      <p className="text-sm text-foreground/60">{EMAIL}</p>
    </main>
  );
}
