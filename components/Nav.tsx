"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/journey", label: "Journey" },
  { href: "/for-my-students", label: "For My Students" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-white/90 px-6 py-4 backdrop-blur dark:border-white/10 dark:bg-black/90">
      <Link href="/" className="font-semibold">
        Alokesh Banerjee
      </Link>
      <ul className="flex gap-6 text-sm">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  active
                    ? "font-semibold text-black dark:text-white"
                    : "text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
