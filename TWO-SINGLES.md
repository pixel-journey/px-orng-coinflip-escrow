# Two stakes of 1 pay 2. One stake of 2 pays 3.

`winPayout` is `floor(stake * 19600 / 10000)`.

| Stake | Payout | Bank extra |
| --- | --- | --- |
| `1` | `1` | `0` |
| `1` and `1` | `2` | `0` |
| `2` | `3` | `1` |

A 1-unit win returns the stake and nothing more, so the reserve for that bet is `0`. The `200` bps edge does not appear. Putting the same two units into one bet pays `3`, which is one more than the two separate bets. The floor is not linear at this size.

This file does not call `orng.wax`.
