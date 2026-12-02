# Banking System

## Description

Implement an in-memory banking system that manages accounts, balances, transfers, spending rankings and scheduled payments.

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

Returns the `n` accounts with the highest total outgoing amount.

- Only successful transfers count toward outgoing spending.
- The outgoing amount is accumulated over the lifetime of the account.
- Deposits do not count as outgoing spending.
- Incoming transfers do not count as outgoing spending.
- Accounts with no outgoing spending have a total of `0`.
- Sort by outgoing amount in descending order.
- If two accounts have the same outgoing amount, sort by account ID in lexicographical ascending order.
- If fewer than `n` accounts exist, return all available accounts.
- Each result follows this format: `"accountId(totalOutgoing)"`.

Example:

```ts
["A(500)", "C(300)", "B(100)"];
```

---

## Level 3 — Scheduled Payments

### 5. schedulePayment

```ts
schedulePayment(
  timestamp: number,
  accountId: string,
  amount: number,
  delay: number
): string | null
```

Schedules a payment from an account to be executed in the future.

- The execution timestamp is `timestamp + delay`.
- Returns a unique payment ID in the format `"payment1"`, `"payment2"`, and so on.
- Returns `null` if the account does not exist.
- Scheduling a payment does not immediately change the account balance.
- The amount and delay are positive integers.

### 6. cancelScheduledPayment

```ts
cancelScheduledPayment(
  timestamp: number,
  accountId: string,
  paymentId: string
): boolean
```

Cancels a scheduled payment that has not yet been processed.

- Returns `true` when a pending payment is successfully cancelled.
- Returns `false` if the account does not exist, the payment does not exist, the payment belongs to a different account, or the payment is no longer pending.
- A cancelled payment must never be executed.

### Scheduled payment execution rules

- Before processing each public operation, execute all pending scheduled payments whose execution timestamp is less than or equal to that operation's timestamp.
- Process due payments in ascending execution-timestamp order.
- If multiple payments have the same execution timestamp, process them in the order they were created.
- A payment is successful only if its account has sufficient funds at execution time.
- On success, debit the account and add the payment amount to that account's outgoing spending total.
- If the account has insufficient funds, mark the payment as failed. Do not debit the account and do not retry the payment later.
- Failed and cancelled payments do not count toward outgoing spending.
- Payments belonging to different accounts are processed independently.
- When a cancellation request is made at or after a payment's execution timestamp, due payments are processed first. Therefore, a payment due at that timestamp can no longer be cancelled.

---

## General Rules

- Account IDs are strings.
- Every newly created account starts with a balance of `0`.
- Balances cannot become negative.
- Amounts and delays are positive integers.
- Operations are processed in non-decreasing timestamp order.
- Before an operation is applied, all scheduled payments due at or before its timestamp are processed.
- Invalid conditions described above must return the specified value rather than throw an error.
- Historical balance queries are not part of Levels 1–3.

---

## Example

```ts
const bank = new BankingSystem();

bank.createAccount(1, "A"); // true
bank.createAccount(2, "B"); // true
bank.deposit(3, "A", 500); // 500

bank.schedulePayment(4, "A", 200, 10); // "payment1"

// The payment is scheduled for timestamp 14.
// The balance has not been debited yet.

bank.deposit(13, "A", 1); // 501
// The payment is not due yet.

bank.deposit(14, "A", 100); // 401
// The payment of 200 executes first: 501 - 200 + 100 = 401.

bank.topSpenders(15, 2);
// ["A(200)", "B(0)"]
```

---

## Future Levels — Not Part of the Current Task

- **Level 4:** Merge accounts and query historical balances.

The exact requirements for Level 4 will be introduced separately.
