import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBooks, openBetCount, place, resolvedBetCount } from "./coinflip.ts";

describe("resolvedBetCount", () => {
  it("is 0 after place", () => {
    let books = emptyBooks(1_000_000n);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "1",
    });
    assert.equal(openBetCount(books), 1);
    assert.equal(resolvedBetCount(books), 0);
  });
});
