"use client";

import { Icon } from "@iconify/react";

export function SocialIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return <Icon icon={`simple-icons:${name}`} className={className} />;
}
