import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  deliver,
  emptyBooks,
  isAllResolved,
  isEmptyBooks,
  place,
} from "./coinflip.ts";

// byte0 = 0x00 → heads
const HEX =
  "0000000000000000000000000000000000000000000000000000000000000000";

describe("isAllResolved", () => {
  it("is false while open and true after deliver", () => {
    const books = emptyBooks(10_000_000n);
    assert.equal(isEmptyBooks(books), true);
    assert.equal(isAllResolved(books), false);
    const open = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "1",
    });
    assert.equal(isAllResolved(open), false);
    const done = deliver(open, "1", HEX, "receiverand");
    assert.equal(isAllResolved(done), true);
  });
});
