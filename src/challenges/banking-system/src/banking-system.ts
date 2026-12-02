import type { BankingSystemInterface } from "./banking-system-interface.js";

type ScheduledPayment = {
  accountId: string;
  timestamp: number;
  amount: number;
  status: "pending" | "executed" | "cancelled" | "failed";
};

type BalanceRecord = {
  timestamp: number;
  balance: number;
};

export class BankingSystem implements BankingSystemInterface {
  private accounts = new Map<string, number>();
  private outgoing = new Map<string, number>();
  private scheduledPayments = new Map<string, ScheduledPayment>();
  private balanceHistory = new Map<string, BalanceRecord[]>();
  private mergedAccounts = new Map<string, number>();
  private paymentCounter = 0;

  private recordBalance(timestamp: number, accountId: string): void {
    const balance = this.accounts.get(accountId);

    if (balance === undefined) {
      return;
    }

    const history = this.balanceHistory.get(accountId) ?? [];

    history.push({
      timestamp,
      balance,
    });

    this.balanceHistory.set(accountId, history);
  }

  private executeScheduledPayments(timestamp: number): void {
    const duePayments = Array.from(this.scheduledPayments.values())
      .filter(
        (payment) =>
          payment.status === "pending" && payment.timestamp <= timestamp,
      )
      .sort((a, b) => a.timestamp - b.timestamp);

    for (const payment of duePayments) {
      const accountBalance = this.accounts.get(payment.accountId);

      if (accountBalance === undefined) {
        payment.status = "failed";
        continue;
      }

      if (accountBalance >= payment.amount) {
        const newBalance = accountBalance - payment.amount;

        this.accounts.set(payment.accountId, newBalance);

        const outgoingAmount = this.outgoing.get(payment.accountId) ?? 0;

        this.outgoing.set(payment.accountId, outgoingAmount + payment.amount);

        payment.status = "executed";

        this.recordBalance(payment.timestamp, payment.accountId);
      } else {
        payment.status = "failed";
      }
    }
  }

  createAccount(timestamp: number, accountId: string): boolean {
    this.executeScheduledPayments(timestamp);

    if (this.accounts.has(accountId) || this.mergedAccounts.has(accountId)) {
      return false;
    }

    this.accounts.set(accountId, 0);
    this.outgoing.set(accountId, 0);

    this.recordBalance(timestamp, accountId);

    return true;
  }

  deposit(timestamp: number, accountId: string, amount: number): number | null {
    this.executeScheduledPayments(timestamp);

    if (!this.accounts.has(accountId)) {
      return null;
    }

    const newBalance = this.accounts.get(accountId)! + amount;

    this.accounts.set(accountId, newBalance);
    this.recordBalance(timestamp, accountId);

    return newBalance;
  }

  transfer(
    timestamp: number,
    sourceAccountId: string,
    targetAccountId: string,
    amount: number,
  ): number | null {
    this.executeScheduledPayments(timestamp);

    if (
      !this.accounts.has(sourceAccountId) ||
      !this.accounts.has(targetAccountId)
    ) {
      return null;
    }

    if (sourceAccountId === targetAccountId) {
      return null;
    }

    const sourceBalance = this.accounts.get(sourceAccountId)!;

    if (sourceBalance < amount) {
      return null;
    }

    const targetBalance = this.accounts.get(targetAccountId)!;
    const outgoingAmount = this.outgoing.get(sourceAccountId)!;

    const newSourceBalance = sourceBalance - amount;
    const newTargetBalance = targetBalance + amount;

    this.accounts.set(sourceAccountId, newSourceBalance);
    this.accounts.set(targetAccountId, newTargetBalance);

    this.outgoing.set(sourceAccountId, outgoingAmount + amount);

    this.recordBalance(timestamp, sourceAccountId);
    this.recordBalance(timestamp, targetAccountId);

    return newSourceBalance;
  }

  topSpenders(timestamp: number, n: number): string[] {
    this.executeScheduledPayments(timestamp);

    return Array.from(this.outgoing.entries())
      .sort(([accountA, amountA], [accountB, amountB]) => {
        if (amountA !== amountB) {
          return amountB - amountA;
        }

        return accountA < accountB ? -1 : accountA > accountB ? 1 : 0;
      })
      .slice(0, n)
      .map(([accountId, amount]) => `${accountId}(${amount})`);
  }

  schedulePayment(
    timestamp: number,
    accountId: string,
    amount: number,
    delay: number,
  ): string | null {
    this.executeScheduledPayments(timestamp);

    if (!this.accounts.has(accountId)) {
      return null;
    }

    this.paymentCounter++;

    const paymentId = `payment${this.paymentCounter}`;

    this.scheduledPayments.set(paymentId, {
      accountId,
      timestamp: timestamp + delay,
      amount,
      status: "pending",
    });

    return paymentId;
  }

  cancelScheduledPayment(
    timestamp: number,
    accountId: string,
    paymentId: string,
  ): boolean {
    this.executeScheduledPayments(timestamp);

    const payment = this.scheduledPayments.get(paymentId);

    if (
      !payment ||
      payment.accountId !== accountId ||
      payment.status !== "pending"
    ) {
      return false;
    }

    payment.status = "cancelled";

    return true;
  }

  mergeAccounts(
    timestamp: number,
    survivingAccountId: string,
    mergedAccountId: string,
  ): boolean {
    this.executeScheduledPayments(timestamp);

    if (
      survivingAccountId === mergedAccountId ||
      !this.accounts.has(survivingAccountId) ||
      !this.accounts.has(mergedAccountId)
    ) {
      return false;
    }

    const survivingBalance = this.accounts.get(survivingAccountId)!;
    const mergedBalance = this.accounts.get(mergedAccountId)!;

    const newBalance = survivingBalance + mergedBalance;

    this.accounts.set(survivingAccountId, newBalance);

    const survivingOutgoing = this.outgoing.get(survivingAccountId)!;
    const mergedOutgoing = this.outgoing.get(mergedAccountId)!;

    this.outgoing.set(survivingAccountId, survivingOutgoing + mergedOutgoing);

    for (const payment of this.scheduledPayments.values()) {
      if (
        payment.accountId === mergedAccountId &&
        payment.status === "pending"
      ) {
        payment.accountId = survivingAccountId;
      }
    }

    this.accounts.delete(mergedAccountId);
    this.outgoing.delete(mergedAccountId);

    this.mergedAccounts.set(mergedAccountId, timestamp);

    this.recordBalance(timestamp, survivingAccountId);

    return true;
  }

  getBalance(
    timestamp: number,
    accountId: string,
    timeAt: number,
  ): number | null {
    this.executeScheduledPayments(timestamp);

    if (timeAt > timestamp) {
      return null;
    }

    const mergedAt = this.mergedAccounts.get(accountId);

    if (mergedAt !== undefined && timeAt >= mergedAt) {
      return null;
    }

    const history = this.balanceHistory.get(accountId);

    if (!history) {
      return null;
    }

    const historicalEntry = history
      .filter((entry) => entry.timestamp <= timeAt)
      .at(-1);

    return historicalEntry?.balance ?? null;
  }
}
