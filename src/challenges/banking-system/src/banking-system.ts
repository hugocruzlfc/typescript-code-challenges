import type { BankingSystemInterface } from "./banking-system-interface.js";

export class BankingSystem implements BankingSystemInterface {
  private accounts = new Map<string, number>();
  private outgoing = new Map<string, number>();

  createAccount(timestamp: number, accountId: string): boolean {
    if (this.accounts.has(accountId)) {
      return false;
    }

    this.accounts.set(accountId, 0);
    this.outgoing.set(accountId, 0);

    return true;
  }

  deposit(timestamp: number, accountId: string, amount: number): number | null {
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
}
