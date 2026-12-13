// A game character reviews its player, Yelp-style, in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const stars = "★☆☆☆☆";
const verdict = "Would not be played again";
const habit = "he hoards 99 potions 'for the final boss,'";
const payoff = "so I died to a tutorial slime as the richest corpse in the kingdom.";

const review = `${stars} ${verdict}: ${habit} ${payoff}`;

if (review.length < 1 || review.length > 199) {
  throw new Error(`review must be 1-199 characters, got ${review.length}`);
}
if (review.includes("\n") || review.trim() !== review) {
  throw new Error("review must be a single line with no outer whitespace");
}
if (!review.startsWith("★")) {
  throw new Error("review must open with its star rating");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
