"use client";

import { useEffect, useState } from "react";

export default function ViewerStamp() {
  const [text, setText] = useState("Received locally");

  useEffect(() => {
    const tz =
      (typeof Intl !== "undefined" &&
        Intl.DateTimeFormat().resolvedOptions().timeZone) ||
      "local";
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const h = String(now.getHours()).padStart(2, "0");
    const mi = String(now.getMinutes()).padStart(2, "0");
    setText(`Received in ${tz} · ${y}-${m}-${d} ${h}:${mi}`);
  }, []);

  return <span>{text}</span>;
}
