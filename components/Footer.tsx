export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex flex-col items-center gap-2 border-t border-black/10 px-6 py-8 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400 sm:flex-row sm:justify-between">
      <a
        href="https://grinbuck.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium"
      >
        Powered by{" "}
        <span className="text-black dark:text-white">grin</span>
        <span className="text-green-600">buck</span>
      </a>
      <p>Alokesh Banerjee &copy; {year}</p>
    </footer>
  );
}
