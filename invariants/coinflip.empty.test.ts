import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBooks, isEmptyBooks, openBetCount, place } from "./coinflip.ts";

describe("isEmptyBooks", () => {
  it("is true on emptyBooks and false after place", () => {
    const books = emptyBooks(10_000_000n);
    assert.equal(isEmptyBooks(books), true);
    const next = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "7",
    });
    assert.equal(openBetCount(next), 1);
    assert.equal(isEmptyBooks(next), false);
  });
});
