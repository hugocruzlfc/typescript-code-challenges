import type { BankingSystemInterface } from "./banking-system-interface.js";

type ScheduledPayment = {
  accountId: string;
  timestamp: number;
  amount: number;
  status: "pending" | "executed" | "cancelled" | "failed";
};

export class BankingSystem implements BankingSystemInterface {
  private accounts = new Map<string, number>();
  private outgoing = new Map<string, number>();
  private scheduledPayments = new Map<string, ScheduledPayment>();
  private paymentCounter = 0;

  createAccount(timestamp: number, accountId: string): boolean {
    this.executeScheduledPayments(timestamp);

    if (this.accounts.has(accountId)) {
      return false;
    }

    this.accounts.set(accountId, 0);
    this.outgoing.set(accountId, 0);

    return true;
  }

  deposit(timestamp: number, accountId: string, amount: number): number | null {
    this.executeScheduledPayments(timestamp);

    if (!this.accounts.has(accountId)) {
      return null;
    }

    const newBalance = this.accounts.get(accountId)! + amount;

    this.accounts.set(accountId, newBalance);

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
    const newOutgoingAmount = outgoingAmount + amount;

    this.accounts.set(sourceAccountId, newSourceBalance);
    this.accounts.set(targetAccountId, newTargetBalance);
    this.outgoing.set(sourceAccountId, newOutgoingAmount);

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

    if (!payment) {
      return false;
    }

    if (payment.accountId !== accountId) {
      return false;
    }

    if (payment.status !== "pending") {
      return false;
    }

    payment.status = "cancelled";

    return true;
  }

  private executeScheduledPayments(timestamp: number): void {
    const duePayments = Array.from(this.scheduledPayments.values())
      .filter(
        (payment) =>
          payment.status === "pending" && payment.timestamp <= timestamp,
      )
      .sort((a, b) => a.timestamp - b.timestamp);

    for (const payment of duePayments) {
      const accountBalance = this.accounts.get(payment.accountId)!;

      if (accountBalance >= payment.amount) {
        this.accounts.set(payment.accountId, accountBalance - payment.amount);

        const outgoingAmount = this.outgoing.get(payment.accountId)!;

        this.outgoing.set(payment.accountId, outgoingAmount + payment.amount);

        payment.status = "executed";
      } else {
        payment.status = "failed";
      }
    }
  }
}
