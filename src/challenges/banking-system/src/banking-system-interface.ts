/* eslint-disable @typescript-eslint/no-unused-vars */

export class BankingSystemInterface {
  createAccount(timestamp: number, accountId: string): boolean {
    return false;
  }

  deposit(
    timestamp: number,
    accountId: string,
    amount: number,
  ): number | null {
    return null;
  }

  transfer(
    timestamp: number,
    sourceAccountId: string,
    targetAccountId: string,
    amount: number,
  ): number | null {
    return null;
  }
}
