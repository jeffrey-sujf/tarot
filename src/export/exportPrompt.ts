import type { Reading } from "../engine/reading";
import { cardByIndex } from "../data/cards";
import { modeById } from "../modes/registry";

function cardLine(label: string, cardIndex: number, orientation: "upright" | "reversed"): string {
  const card = cardByIndex(cardIndex);
  const orientationLabel = orientation === "upright" ? "upright" : "reversed";
  return `- ${label}: ${card.name}, ${orientationLabel}`;
}

/** Builds a plain-text prompt a user can hand to any LLM to get an interpretation of their reading. */
export function buildReadingPrompt(reading: Reading): string {
  const mode = modeById(reading.mode);
  const lines = reading.cards.map((c) => cardLine(c.label, c.cardIndex, c.orientation));

  const intro =
    reading.mode === "decision"
      ? `I did a tarot "Decision" reading weighing two options — "${reading.context.decisionA}" versus "${reading.context.decisionB}". Here is what I drew:`
      : `I did a "${mode.title}" tarot reading. Here is what I drew:`;

  return [
    intro,
    "",
    ...lines,
    "",
    "Please explain what this reading means, what each card suggests in its position, and how the cards relate to each other overall.",
  ].join("\n");
}
