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
    <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-foreground/10 bg-background/90 px-6 py-4 backdrop-blur">
      <Link href="/" className="font-semibold text-foreground">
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
                    ? "font-semibold text-accent"
                    : "text-foreground/60 hover:text-accent"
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
