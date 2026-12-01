// Entry program for make.fun's "Send X to @hammsyyh_" bounty, written for Node 22 with the
// standard library only. It writes the post text to /output/entry.txt, and when the repository
// holds a POST.json naming the posted X post, it copies that file to /output/POST.json, where
// the house gate reads it. The entry itself is the post: a short video about following
// @hammsyyh_ for AI agent, Web3 and crypto insights, posted natively on X from a public
// account. Nothing this program writes about the post is scored; the house reads the post itself.
//
// The run is deterministic: no network calls, no wall clock, nothing read from outside the
// repository, so running it twice writes the same bytes. The output directory is only ever
// created, never removed.

import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The post text below is the entry's own wording: one short, honest reason to follow
// @hammsyyh_, the sponsor's mention written as given, one of this account's play codes, and
// the hashtags the bounty asks the post itself to carry. At 202 characters it sits well inside
// the 280-character limit for an account without a verification badge.
const POST_TEXT = `I came for the AI agent alpha, I stayed because @hammsyyh_ explains Web3 and crypto like it's gossip, not homework. Follow = upgraded timeline. makefun-mermaid-pinto-schooner #AI #AIAgents #Web3 #Crypto`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), POST_TEXT + "\n", "utf8");

const postPath = join(BOT_DIR, "POST.json");
if (existsSync(postPath)) {
  copyFileSync(postPath, join(OUTPUT_DIR, "POST.json"));
}
