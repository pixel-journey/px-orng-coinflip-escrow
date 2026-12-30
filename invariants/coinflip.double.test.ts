import assert from "node:assert/strict";
import test from "node:test";
import { bankExtra, winPayout } from "./coinflip.ts";

test("two stakes of 1 pay 2 together, and one stake of 2 pays 3", () => {
  assert.equal(winPayout(1n), 1n);
  assert.equal(bankExtra(1n), 0n);
  assert.equal(winPayout(1n) + winPayout(1n), 2n);
  assert.equal(winPayout(2n), 3n);
  assert.equal(bankExtra(2n), 1n);
});
