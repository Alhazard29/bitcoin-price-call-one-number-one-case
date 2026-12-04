import { mkdirSync, writeFileSync } from "node:fs";

const entry = "BTC $55,144 at 21:00 WIB 5 Dec. The 24h flush ran $59,365 to $50,923 (-$8,442) on $2.27B liquidations, 4h RSI near 19 — deeply oversold. Mean reversion targets the leg midpoint: ($59,365+$50,923)/2 = $55,144. Invalidation: a close under $50,923 reopens $48,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
