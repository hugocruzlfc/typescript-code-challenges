export interface BankingSystemInterface {
  createAccount(timestamp: number, accountId: string): boolean;

  deposit(timestamp: number, accountId: string, amount: number): number | null;

  transfer(
    timestamp: number,
    sourceAccountId: string,
    targetAccountId: string,
    amount: number,
  ): number | null;

  topSpenders(timestamp: number, n: number): string[];

  schedulePayment(
    timestamp: number,
    accountId: string,
    amount: number,
    delay: number,
  ): string | null;

  cancelScheduledPayment(
    timestamp: number,
    accountId: string,
    paymentId: string,
  ): boolean;

  mergeAccounts(
    timestamp: number,
    survivingAccountId: string,
    mergedAccountId: string,
  ): boolean;

  getBalance(
    timestamp: number,
    accountId: string,
    timeAt: number,
  ): number | null;
}
