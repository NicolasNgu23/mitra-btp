import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary: "bg-surface text-ink shadow-ring hover:shadow-ring-strong",
  outline: "text-white shadow-[0_0_0_1px_rgb(255_255_255/0.4)] hover:bg-white hover:text-ink focus-visible:outline-white",
  inverted: "bg-white text-accent hover:bg-white/90",
};

const sizes = {
  medium: "h-10 px-4",
  large: "h-12 px-6",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export default function ButtonLink({ href, children, variant = "primary", size = "large" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`press inline-flex shrink-0 items-center justify-center rounded-lg text-label whitespace-nowrap ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </Link>
  );
}
