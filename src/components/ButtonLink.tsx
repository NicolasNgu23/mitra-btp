import Link from "next/link";
import type { ReactNode } from "react";

const sizes = {
  medium: "h-10 px-4",
  large: "h-12 px-6",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  size?: keyof typeof sizes;
};

export default function ButtonLink({ href, children, size = "large" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`press inline-flex shrink-0 items-center justify-center rounded-lg bg-accent text-label whitespace-nowrap text-white hover:bg-accent-strong ${sizes[size]}`}
    >
      {children}
    </Link>
  );
}
