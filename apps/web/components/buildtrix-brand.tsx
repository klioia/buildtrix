import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

type BuildtrixBrandProps = {
  compact?: boolean;
  href?: Route;
};

export function BuildtrixBrand({ compact = false, href }: BuildtrixBrandProps) {
  const content = (
    <div className="flex items-center gap-3">
      {compact ? (
        <Image src="/buildtrix-mark-circle.svg" alt="Buildtrix" width={34} height={34} className="h-8 w-8 rounded-2xl" />
      ) : (
        <div className="space-y-1">
          <Image src="/buildtrix-logo.svg" alt="Buildtrix" width={224} height={60} className="h-auto w-[168px] md:w-[188px]" />
          <p className="pl-1 text-[11px] tracking-[0.24em] text-zinc-500">AI OPERATING WORKSPACE</p>
        </div>
      )}
      {compact ? (
        <div>
          <p className="text-sm font-semibold tracking-[0.08em] text-white">BUILDTRIX</p>
        </div>
      ) : null}
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center">
      {content}
    </Link>
  );
}

