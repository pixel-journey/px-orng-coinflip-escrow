import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bankExtra, emptyBooks, openBetCount, place, winPayout } from "./coinflip.ts";

describe("bankExtra / openBetCount", () => {
  it("stake 100 reserves 96 and open count is 1 after place", () => {
    assert.equal(winPayout(100n), 196n);
    assert.equal(bankExtra(100n), 96n);
    let books = emptyBooks(1000n);
    assert.equal(openBetCount(books), 0);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "9",
    });
    assert.equal(openBetCount(books), 1);
    assert.equal(books.reserved, "96");
  });
});
