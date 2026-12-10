"use client";

import Link from "next/link";
import { track } from "@/lib/track";

type Props = React.ComponentProps<"a"> & { event: string; params?: Record<string, string>; external?: boolean };

export function TrackedLink({ event, params, external, href = "#", onClick, ...rest }: Props) {
  const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    track(event, params);
    onClick?.(e);
  };
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" onClick={handle} {...rest} />;
  return <Link href={href} onClick={handle} {...rest} />;
}
