"use client";

import { useEffect, useState } from "react";

type Band = "night" | "morning" | "midday" | "evening" | "late";

const COUPLETS: Record<Band, [string, string]> = {
  night: ["Denial sleeps.", "The ice does not."],
  morning: ["The sun rose on warmer water.", "Again."],
  midday: ["Denial is not an opinion.", "It is a policy."],
  evening: ["The forecast was filed in 1977.", "The denial is a later draft."],
  late: ["The headlines are retired.", "The physics is not."],
};

function band(h: number): Band {
  if (h < 6) return "night";
  if (h < 11) return "morning";
  if (h < 17) return "midday";
  if (h < 22) return "evening";
  return "late";
}

export default function DenialCouplet() {
  // SSR renders the clinical default; hour-aware variant hydrates client-side.
  const [lines, setLines] = useState<[string, string]>(COUPLETS.midday);

  useEffect(() => {
    setLines(COUPLETS[band(new Date().getHours())]);
  }, []);

  return (
    <>
      {lines[0]}
      <br />
      {lines[1]}
    </>
  );
}
