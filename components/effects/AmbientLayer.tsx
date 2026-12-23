"use client";

import dynamic from "next/dynamic";

const AmbientCanvas = dynamic(
  () => import("@/components/effects/AmbientCanvas"),
  { ssr: false, loading: () => null },
);

export function AmbientLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <AmbientCanvas />
    </div>
  );
}
