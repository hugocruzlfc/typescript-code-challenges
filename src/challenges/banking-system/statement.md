# Banking System

## Description

Implement an in-memory banking system that manages accounts and their balances.

This challenge is progressive. Complete each level before moving to the next one. For now, implement **Level 1 only**. Do not implement future levels until their requirements are introduced.

## Level 1 — Account Management

Implement the following operations.

### 1. createAccount

```ts
createAccount(timestamp: number, accountId: string): boolean
```

Creates a new account with an initial balance of `0`.

- Returns `true` when the account is created.
- Returns `false` if an account with the same ID already exists.
- Account IDs are unique.

### 2. deposit

```ts
deposit(timestamp: number, accountId: string, amount: number): number | null
```

Adds `amount` to the account balance.

- Returns the account's new balance after the deposit.
- Returns `null` if the account does not exist.
- The amount is a positive integer.

### 3. transfer

```ts
transfer(
  timestamp: number,
  sourceAccountId: string,
  targetAccountId: string,
  amount: number
): number | null
```

Transfers money from one existing account to another.

- Returns the source account's new balance after a successful transfer.
- Returns `null` if either account does not exist.
- Returns `null` if the source and target account IDs are the same.
- Returns `null` if the source account has insufficient funds.
- The amount is a positive integer.
- A failed transfer must not change either account's balance.

## General Rules

- Account IDs are strings.
- Every newly created account starts with a balance of `0`.
- Balances are numeric and cannot become negative.
- Each operation receives a timestamp. Level 1 applies operations immediately in the order they are called; historical balance queries are not part of this level.
- Do not throw errors for the invalid conditions described above; use the specified return values.

## Examples

```ts
const bank = new BankingSystem();

bank.createAccount(1, "A");
// true

bank.createAccount(2, "A");
// false

bank.deposit(3, "A", 100);
// 100

bank.createAccount(4, "B");
// true

bank.transfer(5, "A", "B", 30);
// 70

bank.deposit(6, "MISSING", 50);
// null

bank.transfer(7, "A", "B", 1000);
// null (insufficient funds)
```

## Future Levels — Not Part of the Current Task

These are only a preview. Do not implement them yet.

- **Level 2:** rank accounts by total outgoing money (top spenders), including deterministic tie-breaking.
- **Level 3:** schedule payments for future execution and support cancellation.
- **Level 4:** merge accounts and query historical balances.

The exact requirements for each level will be added when you reach it.
