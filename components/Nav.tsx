"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pageLinks = [
  { href: "/journey", label: "Journey" },
  { href: "/for-my-students", label: "For My Students" },
];

const EMAIL = "banerjee.alokesh@gmail.com";

const linkClass = (active: boolean) =>
  active ? "font-semibold text-accent" : "text-foreground/60 hover:text-accent";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-foreground/10 bg-background/90 px-6 py-4 backdrop-blur">
      <Link href="/" className="font-semibold text-foreground">
        Alokesh Banerjee
      </Link>
      <ul className="flex gap-6 text-sm">
        {pageLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass(pathname === link.href)}>
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <a href={`mailto:${EMAIL}`} className={linkClass(false)}>
            Contact
          </a>
        </li>
        <li>
          <Link href="/admin" className={linkClass(pathname === "/admin")}>
            Admin
          </Link>
        </li>
      </ul>
    </nav>
  );
}
