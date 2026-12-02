import { BankingSystemInterface } from "./banking-system-interface.js";

export class BankingSystem extends BankingSystemInterface {
  private accounts = new Map<string, number>();

  override createAccount(timestamp: number, accountId: string): boolean {
    if (this.accounts.has(accountId)) {
      return false;
    }

    this.accounts.set(accountId, 0);
    return true;
  }

  override deposit(
    timestamp: number,
    accountId: string,
    amount: number,
  ): number | null {
    if (!this.accounts.has(accountId)) {
      return null;
    }

    const newBalance = this.accounts.get(accountId)! + amount;
    this.accounts.set(accountId, newBalance);
    return newBalance;
  }

  override transfer(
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

    const newSourceBalance = sourceBalance - amount;
    const newTargetBalance = this.accounts.get(targetAccountId)! + amount;

    this.accounts.set(sourceAccountId, newSourceBalance);
    this.accounts.set(targetAccountId, newTargetBalance);

    return newSourceBalance;
  }
}
