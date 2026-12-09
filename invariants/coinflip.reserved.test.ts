import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  bankExtra,
  emptyBooks,
  isReservedPositive,
  place,
} from "./coinflip.ts";

describe("isReservedPositive", () => {
  it("tracks locked payout extras", () => {
    const empty = emptyBooks(1_000_000n);
    assert.equal(isReservedPositive(empty), false);
    const books = place(empty, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "1",
    });
    assert.equal(BigInt(books.reserved), bankExtra(100n));
    assert.equal(isReservedPositive(books), true);
  });
});
