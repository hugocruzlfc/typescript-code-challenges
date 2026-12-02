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
});
