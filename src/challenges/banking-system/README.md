# Banking System

An in-memory banking system implemented in TypeScript as part of the [TypeScript Code Challenges](https://github.com/hugocruzlfc/typescript-code-challenges) collection.

## Current Scope

This challenge is progressive and currently covers:

- **Level 1 — Account Management:** create accounts, deposit funds and transfer money.
- **Level 2 — Spending Rankings:** rank accounts by their accumulated outgoing amounts.
- **Level 3 — Scheduled Payments:** schedule future payments, execute them automatically and cancel pending payments.

Level 4 (account merging and historical balance queries) is not part of the current implementation.

See [statement.md](./statement.md) for the complete specification and method signatures.

## Project Structure

```text
banking-system/
├── README.md
├── statement.md
├── src/
│   ├── banking-system-interface.ts
│   └── banking-system.ts
└── tests/
    └── banking-system.test.ts
```

## Architecture

- `BankingSystemInterface` defines the public API.
- `BankingSystem` implements that contract and keeps account balances, outgoing totals and scheduled payments in Maps.
- Scheduled payments have an ID, account ID, execution timestamp, amount and lifecycle status.
- Pending payments are processed in execution-time order before each public operation. Payments with the same execution timestamp retain their creation order.
- A scheduled payment is debited only when it becomes due and the account has sufficient funds.
- Successful scheduled payments count toward the account's outgoing spending total. Failed and cancelled payments do not.

## Testing

Tests use [Vitest](https://vitest.dev/).

From the repository root:

```bash
pnpm test:run
```

Run only this challenge:

```bash
pnpm exec vitest run src/challenges/banking-system/tests/banking-system.test.ts
```

Run TypeScript type checking:

```bash
pnpm check
```

## Concepts Practiced

- Maps and keyed state.
- TypeScript interfaces and implementation contracts.
- Conditional operations and validation.
- Atomic state changes.
- Maintaining balance invariants.
- Aggregation and deterministic sorting.
- Scheduled operations and lifecycle states.
- Chronological processing and edge-case testing.
