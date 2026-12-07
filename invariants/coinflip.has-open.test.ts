import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  deliver,
  emptyBooks,
  hasOpenBets,
  isAllResolved,
  place,
} from "./coinflip.ts";

// byte0 = 0x00 → heads
const HEX =
  "0000000000000000000000000000000000000000000000000000000000000000";

describe("hasOpenBets", () => {
  it("is true after place and false after deliver", () => {
    let books = emptyBooks(10_000_000n);
    assert.equal(hasOpenBets(books), false);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "1",
    });
    assert.equal(hasOpenBets(books), true);
    books = deliver(books, "1", HEX, "receiverand");
    assert.equal(hasOpenBets(books), false);
    assert.equal(isAllResolved(books), true);
  });
});
