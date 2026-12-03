import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBooks, openBetCount, place, rerequestCount } from "./coinflip.ts";

describe("rerequestCount", () => {
  it("is 0 after place while open is 1", () => {
    const books = emptyBooks(10_000_000n);
    const next = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "42",
    });
    assert.equal(openBetCount(next), 1);
    assert.equal(rerequestCount(next), 0);
  });
});
