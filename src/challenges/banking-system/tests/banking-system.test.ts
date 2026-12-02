import { beforeEach, describe, expect, it } from "vitest";
import { BankingSystem } from "../src/banking-system.js";

describe("BankingSystem", () => {
  let system: BankingSystem;

  beforeEach(() => {
    system = new BankingSystem();
  });

  describe("createAccount", () => {
    it("creates an account", () => {
      expect(system.createAccount(1, "A")).toBe(true);
    });

    it("starts a new account with a zero balance", () => {
      system.createAccount(1, "A");

      expect(system.deposit(2, "A", 25)).toBe(25);
    });

    it("does not create an account with a duplicate ID", () => {
      expect(system.createAccount(1, "A")).toBe(true);
      expect(system.createAccount(2, "A")).toBe(false);
    });

    it("allows different accounts to be created independently", () => {
      expect(system.createAccount(1, "A")).toBe(true);
      expect(system.createAccount(2, "B")).toBe(true);
    });
  });

  describe("deposit", () => {
    it("deposits money and returns the new balance", () => {
      system.createAccount(1, "A");

      expect(system.deposit(2, "A", 100)).toBe(100);
      expect(system.deposit(3, "A", 50)).toBe(150);
    });

    it("returns null when the account does not exist", () => {
      expect(system.deposit(1, "MISSING", 100)).toBeNull();
    });
  });

  describe("transfer", () => {
    beforeEach(() => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.deposit(3, "A", 100);
    });

    it("transfers money and returns the source balance", () => {
      expect(system.transfer(4, "A", "B", 30)).toBe(70);
      expect(system.deposit(5, "B", 1)).toBe(31);
    });

    it("returns null when the source account does not exist", () => {
      expect(system.transfer(4, "MISSING", "B", 10)).toBeNull();
    });

    it("returns null when the target account does not exist", () => {
      expect(system.transfer(4, "A", "MISSING", 10)).toBeNull();
    });

    it("does not allow transferring to the same account", () => {
      expect(system.transfer(4, "A", "A", 10)).toBeNull();
      expect(system.deposit(5, "A", 1)).toBe(101);
    });

    it("does not allow a transfer with insufficient funds", () => {
      expect(system.transfer(4, "A", "B", 101)).toBeNull();
      expect(system.transfer(5, "A", "B", 100)).toBe(0);
    });

    it("does not change either balance after a failed transfer", () => {
      expect(system.transfer(4, "A", "B", 101)).toBeNull();

      expect(system.transfer(5, "A", "B", 100)).toBe(0);
    });
  });

  describe("topSpenders", () => {
    it("returns accounts ordered by total outgoing amount", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.createAccount(3, "C");

      system.deposit(4, "A", 500);
      system.deposit(5, "B", 300);

      system.transfer(6, "A", "B", 200);
      system.transfer(7, "A", "C", 100);
      system.transfer(8, "B", "C", 300);

      expect(system.topSpenders(9, 3)).toEqual([
        "A(300)",
        "B(300)",
        "C(0)",
      ]);
    });

    it("accumulates outgoing amounts across multiple transfers", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.createAccount(3, "C");

      system.deposit(4, "A", 500);
      system.transfer(5, "A", "B", 100);
      system.transfer(6, "A", "C", 150);

      expect(system.topSpenders(7, 3)).toEqual([
        "A(250)",
        "B(0)",
        "C(0)",
      ]);
    });

    it("does not count deposits or incoming transfers as outgoing spending", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.createAccount(3, "C");

      system.deposit(4, "A", 100);
      system.deposit(5, "B", 500);
      system.transfer(6, "A", "B", 50);

      expect(system.topSpenders(7, 3)).toEqual([
        "A(50)",
        "B(0)",
        "C(0)",
      ]);
    });

    it("sorts tied accounts by account ID in lexicographical order", () => {
      system.createAccount(1, "Z");
      system.createAccount(2, "M");
      system.createAccount(3, "A");

      system.deposit(4, "Z", 100);
      system.deposit(5, "M", 100);
      system.deposit(6, "A", 100);

      system.transfer(7, "Z", "M", 10);
      system.transfer(8, "M", "A", 10);
      system.transfer(9, "A", "Z", 10);

      expect(system.topSpenders(10, 3)).toEqual([
        "A(10)",
        "M(10)",
        "Z(10)",
      ]);
    });

    it("does not count failed transfers", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.deposit(3, "A", 50);

      expect(system.transfer(4, "A", "B", 51)).toBeNull();
      expect(system.transfer(5, "A", "MISSING", 10)).toBeNull();
      expect(system.transfer(6, "MISSING", "B", 10)).toBeNull();
      expect(system.transfer(7, "A", "A", 10)).toBeNull();

      expect(system.topSpenders(8, 2)).toEqual(["A(0)", "B(0)"]);
    });

    it("returns only the requested number of accounts", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.createAccount(3, "C");

      system.deposit(4, "A", 100);
      system.transfer(5, "A", "B", 30);

      expect(system.topSpenders(6, 1)).toEqual(["A(30)"]);
    });

    it("returns all accounts when n is greater than the number of accounts", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");

      expect(system.topSpenders(3, 5)).toEqual(["A(0)", "B(0)"]);
    });

    it("includes accounts with no outgoing transfers when there is room", () => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.createAccount(3, "C");

      system.deposit(4, "A", 100);
      system.transfer(5, "A", "B", 40);

      expect(system.topSpenders(6, 3)).toEqual([
        "A(40)",
        "B(0)",
        "C(0)",
      ]);
    });
  });

  describe("schedulePayment", () => {
    beforeEach(() => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.deposit(3, "A", 500);
    });

    it("schedules a payment and returns a sequential payment ID", () => {
      expect(system.schedulePayment(4, "A", 100, 10)).toBe("payment1");
      expect(system.schedulePayment(5, "A", 50, 10)).toBe("payment2");
    });

    it("returns null when the account does not exist", () => {
      expect(system.schedulePayment(4, "MISSING", 100, 10)).toBeNull();
    });

    it("does not debit the account when the payment is scheduled", () => {
      system.schedulePayment(4, "A", 200, 10);

      expect(system.deposit(5, "A", 1)).toBe(501);
    });

    it("executes a due payment before the next operation", () => {
      system.schedulePayment(4, "A", 200, 10);

      expect(system.deposit(14, "A", 100)).toBe(400);
    });

    it("does not execute a payment before its scheduled timestamp", () => {
      system.schedulePayment(4, "A", 200, 10);

      expect(system.deposit(13, "A", 1)).toBe(501);
      expect(system.deposit(14, "A", 1)).toBe(302);
    });

    it("counts successfully executed payments as outgoing spending", () => {
      system.schedulePayment(4, "A", 200, 10);

      expect(system.topSpenders(14, 2)).toEqual(["A(200)", "B(0)"]);
    });

    it("marks a payment as failed when the account has insufficient funds", () => {
      system.schedulePayment(4, "A", 600, 10);

      expect(system.deposit(14, "A", 100)).toBe(600);
      expect(system.topSpenders(15, 2)).toEqual(["A(0)", "B(0)"]);
    });

    it("processes payments in chronological order", () => {
      system.schedulePayment(4, "A", 400, 20); // Due at 24.
      system.schedulePayment(5, "A", 200, 10); // Due at 15.

      expect(system.deposit(24, "A", 1)).toBe(301);
      expect(system.topSpenders(25, 2)).toEqual(["A(200)", "B(0)"]);
    });

    it("preserves creation order when payments have the same timestamp", () => {
      system.schedulePayment(4, "A", 400, 10);
      system.schedulePayment(5, "A", 200, 9);

      expect(system.deposit(14, "A", 1)).toBe(101);
      expect(system.topSpenders(15, 2)).toEqual(["A(400)", "B(0)"]);
    });
  });

  describe("cancelScheduledPayment", () => {
    beforeEach(() => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.deposit(3, "A", 500);
    });

    it("cancels a pending payment", () => {
      const paymentId = system.schedulePayment(4, "A", 200, 10)!;

      expect(system.cancelScheduledPayment(5, "A", paymentId)).toBe(true);
      expect(system.deposit(14, "A", 1)).toBe(501);
      expect(system.topSpenders(15, 2)).toEqual(["A(0)", "B(0)"]);
    });

    it("returns false when the payment does not exist", () => {
      expect(system.cancelScheduledPayment(4, "A", "payment999")).toBe(false);
    });

    it("returns false when the account does not exist", () => {
      const paymentId = system.schedulePayment(4, "A", 100, 10)!;

      expect(
        system.cancelScheduledPayment(5, "MISSING", paymentId),
      ).toBe(false);
    });

    it("returns false when the payment belongs to another account", () => {
      const paymentId = system.schedulePayment(4, "A", 100, 10)!;

      expect(system.cancelScheduledPayment(5, "B", paymentId)).toBe(false);
      expect(system.deposit(14, "A", 1)).toBe(401);
    });

    it("returns false when the payment has already executed", () => {
      const paymentId = system.schedulePayment(4, "A", 100, 10)!;

      system.deposit(14, "A", 1);

      expect(system.cancelScheduledPayment(15, "A", paymentId)).toBe(false);
    });

    it("returns false when the payment has already failed", () => {
      const paymentId = system.schedulePayment(4, "A", 600, 10)!;

      system.deposit(14, "A", 1);

      expect(system.cancelScheduledPayment(15, "A", paymentId)).toBe(false);
    });

    it("executes a payment due at the cancellation timestamp before attempting cancellation", () => {
      const paymentId = system.schedulePayment(4, "A", 100, 10)!;

      expect(system.cancelScheduledPayment(14, "A", paymentId)).toBe(false);
      expect(system.deposit(15, "A", 1)).toBe(401);
    });

    it("returns false when the payment was already cancelled", () => {
      const paymentId = system.schedulePayment(4, "A", 100, 10)!;

      expect(system.cancelScheduledPayment(5, "A", paymentId)).toBe(true);
      expect(system.cancelScheduledPayment(6, "A", paymentId)).toBe(false);
    });
  });

  describe("mergeAccounts", () => {
    beforeEach(() => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.createAccount(3, "C");
      system.deposit(4, "A", 300);
      system.deposit(5, "B", 200);
      system.transfer(6, "A", "C", 50);
      system.transfer(7, "B", "C", 25);
    });

    it("merges balances and outgoing totals into the surviving account", () => {
      expect(system.mergeAccounts(8, "A", "B")).toBe(true);

      expect(system.deposit(9, "A", 1)).toBe(426);
      expect(system.deposit(10, "B", 1)).toBeNull();
      expect(system.topSpenders(11, 3)).toEqual(["A(75)", "C(0)"]);
    });

    it("returns false when either account does not exist", () => {
      expect(system.mergeAccounts(8, "A", "MISSING")).toBe(false);
      expect(system.mergeAccounts(9, "MISSING", "A")).toBe(false);
    });

    it("returns false when both account IDs are the same", () => {
      expect(system.mergeAccounts(8, "A", "A")).toBe(false);
      expect(system.deposit(9, "A", 1)).toBe(251);
    });

    it("does not change balances when a merge fails", () => {
      expect(system.mergeAccounts(8, "A", "MISSING")).toBe(false);
      expect(system.deposit(9, "A", 1)).toBe(251);
      expect(system.deposit(10, "B", 1)).toBe(175);
    });

    it("reassigns pending payments from the merged account", () => {
      const paymentId = system.schedulePayment(8, "B", 100, 5);

      expect(system.mergeAccounts(9, "A", "B")).toBe(true);
      expect(system.cancelScheduledPayment(10, "A", paymentId!)).toBe(true);
      expect(system.deposit(14, "A", 1)).toBe(426);
    });

    it("executes reassigned pending payments against the surviving account", () => {
      system.schedulePayment(8, "B", 100, 5);

      expect(system.mergeAccounts(9, "A", "B")).toBe(true);
      expect(system.deposit(13, "A", 1)).toBe(326);
      expect(system.topSpenders(14, 2)).toEqual(["A(175)", "C(0)"]);
    });

    it("processes due payments before merging accounts", () => {
      system.schedulePayment(8, "B", 100, 1);

      expect(system.mergeAccounts(9, "A", "B")).toBe(true);
      expect(system.deposit(10, "A", 1)).toBe(326);
    });

    it("does not allow a merged account ID to be recreated", () => {
      expect(system.mergeAccounts(8, "A", "B")).toBe(true);
      expect(system.createAccount(9, "B")).toBe(false);
    });
  });

  describe("getBalance", () => {
    beforeEach(() => {
      system.createAccount(1, "A");
      system.createAccount(2, "B");
      system.deposit(3, "A", 100);
      system.transfer(4, "A", "B", 30);
    });

    it("returns the balance at the requested historical timestamp", () => {
      expect(system.getBalance(5, "A", 1)).toBe(0);
      expect(system.getBalance(5, "A", 3)).toBe(100);
      expect(system.getBalance(5, "A", 4)).toBe(70);
      expect(system.getBalance(5, "B", 4)).toBe(30);
    });

    it("returns null when the account did not exist at the requested time", () => {
      expect(system.getBalance(5, "A", 0)).toBeNull();
      expect(system.getBalance(5, "MISSING", 5)).toBeNull();
    });

    it("returns null when the requested time is later than the query timestamp", () => {
      expect(system.getBalance(5, "A", 6)).toBeNull();
    });

    it("returns the latest balance when multiple operations share a timestamp", () => {
      system.deposit(5, "A", 10);
      system.deposit(5, "A", 20);

      expect(system.getBalance(5, "A", 5)).toBe(100);
    });

    it("includes scheduled payments in the historical balance", () => {
      system.schedulePayment(5, "A", 20, 3);

      expect(system.getBalance(10, "A", 7)).toBe(50);
      expect(system.getBalance(10, "A", 8)).toBe(50);
    });

    it("preserves the merged account history before the merge timestamp", () => {
      system.deposit(5, "B", 40);
      system.mergeAccounts(6, "A", "B");

      expect(system.getBalance(7, "B", 5)).toBe(70);
      expect(system.getBalance(7, "B", 6)).toBeNull();
      expect(system.getBalance(7, "B", 7)).toBeNull();
    });

    it("returns the combined balance for the surviving account at merge time", () => {
      system.deposit(5, "B", 40);
      system.mergeAccounts(6, "A", "B");

      expect(system.getBalance(7, "A", 5)).toBe(70);
      expect(system.getBalance(7, "A", 6)).toBe(110);
    });

    it("records scheduled payment execution at its due timestamp", () => {
      system.schedulePayment(5, "A", 20, 2);

      expect(system.getBalance(10, "A", 6)).toBe(70);
      expect(system.getBalance(10, "A", 7)).toBe(50);
    });
  });

});
