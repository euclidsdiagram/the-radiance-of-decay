"use client";

import { useEffect } from "react";

export default function ConsoleHandshake() {
  useEffect(() => {
    const tz =
      (typeof Intl !== "undefined" &&
        Intl.DateTimeFormat().resolvedOptions().timeZone) ||
      "unknown";

    // eslint-disable-next-line no-console
    console.log(
      "%cTHE RADIANCE OF DECAY",
      "font:700 14px 'JetBrains Mono',monospace;color:#FF3E00;letter-spacing:0.25em;line-height:2"
    );
    // eslint-disable-next-line no-console
    console.log(
      "%cPlanetary decay log — transmission active.\n" +
        "First signal:  1977-07-12T00:00:00Z\n" +
        "Received:      " +
        new Date().toISOString() +
        "\n" +
        "Observer TZ:   " +
        tz +
        "\n—\n" +
        "If this line was read, the grief is shared.",
      "font:400 11px 'JetBrains Mono',monospace;color:#00F0FF;line-height:1.7"
    );
  }, []);

  return null;
}
