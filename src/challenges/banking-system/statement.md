# Banking System

## Description

Implement an in-memory banking system that manages accounts, balances, transfers, and spending rankings.

This challenge is progressive. Complete each level before moving to the next one.

---

## Level 1 — Account Management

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

---

## Level 2 — Spending Rankings

### 4. topSpenders

```ts
topSpenders(timestamp: number, n: number): string[]
```

Returns the `n` accounts with the highest total outgoing transfer amounts.

- Only successful transfers count toward outgoing spending.
- The outgoing amount is accumulated over the lifetime of the account.
- Deposits do not count as outgoing spending.
- Incoming transfers do not count as outgoing spending.
- Accounts with no outgoing transfers have a total outgoing amount of `0`.
- Accounts must be sorted by total outgoing amount in descending order.
- If two accounts have the same outgoing amount, sort them by account ID in lexicographical ascending order.
- If fewer than `n` accounts exist, return all available accounts.
- Each result must follow this format: `"accountId(totalOutgoing)"`.

Example:

```ts
["A(500)", "C(300)", "B(100)"];
```

The number inside parentheses represents the account's total outgoing transfer amount.

---

## General Rules

- Account IDs are strings.
- Every newly created account starts with a balance of `0`.
- Balances are numeric and cannot become negative.
- Amounts are positive integers.
- Each operation receives a timestamp.
- Levels 1 and 2 apply operations immediately in the order they are called.
- Historical balance queries are not part of these levels.
- Do not throw errors for the invalid conditions described above; use the specified return values.

---

## Examples

```ts
const bank = new BankingSystem();

bank.createAccount(1, "A"); // true
bank.createAccount(2, "B"); // true
bank.createAccount(3, "C"); // true

bank.deposit(4, "A", 500); // 500
bank.deposit(5, "B", 300); // 300

bank.transfer(6, "A", "B", 200); // 300
bank.transfer(7, "A", "C", 100); // 200
bank.transfer(8, "B", "C", 300); // 0

bank.topSpenders(9, 3);
// ["A(300)", "B(300)", "C(0)"]
```

A and B have both sent `300`. A appears first because its account ID comes first lexicographically.

---

## Future Levels — Not Part of the Current Task

Do not implement these levels yet.

- **Level 3:** Schedule payments for future execution and support cancellation.
- **Level 4:** Merge accounts and query historical balances.

The exact requirements for each level will be introduced separately.
