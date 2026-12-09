import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  deliver,
  emptyBooks,
  hasOpenBets,
  hasRerequest,
  isAllResolved,
  place,
  rerequestCount,
} from "./coinflip.ts";

const REJECT = "fe" + "00".repeat(31);

describe("hasRerequest", () => {
  it("is true after a rejected byte", () => {
    let books = emptyBooks(1_000_000n);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      signingValue: "1",
    });
    assert.equal(hasOpenBets(books), true);
    assert.equal(hasRerequest(books), false);
    books = deliver(books, "1", REJECT, "randnotify");
    assert.equal(rerequestCount(books), 1);
    assert.equal(hasRerequest(books), true);
    assert.equal(hasOpenBets(books), false);
    assert.equal(isAllResolved(books), false);
  });
});
