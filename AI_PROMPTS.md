# AI handoff — coinflip escrow

## Agent tooling

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

| Source | Role |
| --- | --- |
| [wax-orng](https://github.com/worldwide-asset-exchange/wax-orng) | requestrand + callbacks |
| [dual-callback](https://github.com/pixel-journey/px-orng-dual-callback-idempotent) | Once-resolve (coinflip is stricter on entropy mismatch) |
| [dice](https://github.com/pixel-journey/px-orng-dice-multi-tier-payout) | Different reject window |
| [ORNG-LEARNING-PATH](https://github.com/pixel-journey/px-contract-examples-vault/blob/main/docs/ORNG-LEARNING-PATH.md) | Curriculum |

## Non-negotiables

1. Stake 10000 → win pays **19600** (200 bps edge at chance 50).
2. Reject / rerequest bytes **254–255** only.
3. Bank reserve is taken **at place**, not at deliver.
4. Do not reuse dice **200–255** or roulette **222–255**.
5. Coinflip is stricter on entropy mismatch than dual-callback's already_resolved path — do not merge without reading both.
6. `orng.wax` is WAX-only. No broadcast in this pure lab.

## Prompt seeds

- "Stake 10000 win — payout amount?"
- "Byte 254 arrives — reject or settle?"
- "Contrast reject windows: coinflip vs dice vs roulette."
- "Show reserve check at place, not at deliver."

## Do not

- Use dice chance-49 math here.
- Settle rejected bytes as tails.
- Claim live orng auth from this book.
