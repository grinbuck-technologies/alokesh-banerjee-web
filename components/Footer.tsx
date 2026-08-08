import { CopyrightYear } from "./CopyrightYear";

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2 border-t border-foreground/10 px-6 py-8 text-sm text-foreground/60 sm:flex-row sm:justify-between">
      <a
        href="https://grinbuck.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium"
      >
        Powered by{" "}
        <span className="text-foreground">grin</span>
        <span className="text-grinbuck">buck</span>
      </a>
      <p>
        Alokesh Banerjee &copy; <CopyrightYear />
      </p>
    </footer>
  );
}
