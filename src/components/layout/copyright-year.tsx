"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function currentYear() {
  return new Date().getFullYear();
}

export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear);
}
