# Banking System

An in-memory banking system implemented in TypeScript as part of the [TypeScript Code Challenges](https://github.com/hugocruzlfc/typescript-code-challenges) collection.

## Current Scope

The current exercise is **Level 1 — Account Management**:

- Create accounts.
- Deposit money.
- Transfer money between accounts.
- Reject invalid operations without changing balances.

Future levels will introduce rankings, scheduled payments, account merging and historical balance queries. They are intentionally out of scope until Level 1 is complete.

See [statement.md](./statement.md) for the full Level 1 specification and method signatures.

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

- `BankingSystemInterface` defines the public API and default return values.
- `BankingSystem` extends the interface and contains the implementation.
- The initial implementation is intentionally left for the learner.

A suitable starting data structure for Level 1 is a `Map<string, number>`, where each key is an account ID and each value is its current balance. You are free to choose another data structure if you can justify it.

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
- Conditional operations and validation.
- Atomic state changes.
- Handling missing entities.
- Maintaining invariants (balances must not become negative).
- Unit testing and edge cases.
