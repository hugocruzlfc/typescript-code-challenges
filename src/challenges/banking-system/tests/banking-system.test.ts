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
});
