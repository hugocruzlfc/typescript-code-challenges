import { beforeEach, describe, expect, it } from "vitest";
import { ParcelTrackingSystem } from "../src/parcel-tracking-system.js";

describe("ParcelTrackingSystem", () => {
  let system: ParcelTrackingSystem;

  beforeEach(() => {
    system = new ParcelTrackingSystem();
  });

  describe("setAttribute and getAttribute", () => {
    it("creates a parcel and retrieves an attribute", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.getAttribute(1, "PKG-001", "priority")).toBe(4);
    });

    it("returns null when the parcel does not exist", () => {
      expect(system.getAttribute(0, "PKG-404", "priority")).toBeNull();
    });

    it("returns null when the attribute does not exist", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.getAttribute(1, "PKG-001", "location")).toBeNull();
    });

    it("overwrites an existing attribute without duplicating it", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);
      system.setAttribute(1, "PKG-001", "priority", 9);

      expect(system.getAttribute(2, "PKG-001", "priority")).toBe(9);
      expect(system.getAllAttributes(2, "PKG-001")).toEqual(["priority(9)"]);
    });

    it("keeps parcels independent", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);
      system.setAttribute(1, "PKG-002", "priority", 9);

      expect(system.getAttribute(2, "PKG-001", "priority")).toBe(4);
      expect(system.getAttribute(2, "PKG-002", "priority")).toBe(9);
    });
  });

  describe("updateIfMatch", () => {
    it("updates an attribute when the expected value matches", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.updateIfMatch(1, "PKG-001", "priority", 4, 9)).toBe(true);
      expect(system.getAttribute(2, "PKG-001", "priority")).toBe(9);
    });

    it("does not update when the expected value differs", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.updateIfMatch(1, "PKG-001", "priority", 5, 9)).toBe(false);
      expect(system.getAttribute(2, "PKG-001", "priority")).toBe(4);
    });

    it("returns false when the parcel does not exist", () => {
      expect(system.updateIfMatch(0, "PKG-404", "priority", 4, 9)).toBe(false);
    });

    it("returns false when the attribute does not exist", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.updateIfMatch(1, "PKG-001", "location", 4, 9)).toBe(false);
    });

    it("allows updating an attribute to its current value", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.updateIfMatch(1, "PKG-001", "priority", 4, 4)).toBe(true);
      expect(system.getAttribute(2, "PKG-001", "priority")).toBe(4);
    });
  });

  describe("removeIfMatch", () => {
    it("removes an attribute when the expected value matches", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.removeIfMatch(1, "PKG-001", "priority", 4)).toBe(true);
      expect(system.getAttribute(2, "PKG-001", "priority")).toBeNull();
    });

    it("does not remove an attribute when the expected value differs", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.removeIfMatch(1, "PKG-001", "priority", 5)).toBe(false);
      expect(system.getAttribute(2, "PKG-001", "priority")).toBe(4);
    });

    it("returns false when the parcel does not exist", () => {
      expect(system.removeIfMatch(0, "PKG-404", "priority", 4)).toBe(false);
    });

    it("returns false when the attribute does not exist", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.removeIfMatch(1, "PKG-001", "location", 4)).toBe(false);
    });
  });

  describe("getAllAttributes", () => {
    it("returns every attribute in insertion order", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);
      system.setAttribute(1, "PKG-001", "actual", 20);
      system.setAttribute(2, "PKG-001", "location", 30);

      expect(system.getAllAttributes(3, "PKG-001")).toEqual([
        "priority(4)",
        "actual(20)",
        "location(30)",
      ]);
    });

    it("returns an empty array when the parcel does not exist", () => {
      expect(system.getAllAttributes(0, "PKG-404")).toEqual([]);
    });

    it("returns an empty array when the parcel has no attributes", () => {
      system.setAttribute(0, "PKG-001", "temporary", 1);
      system.removeIfMatch(1, "PKG-001", "temporary", 1);

      expect(system.getAllAttributes(2, "PKG-001")).toEqual([]);
    });

    it("preserves an attribute position when its value is overwritten", () => {
      system.setAttribute(0, "PKG-001", "first", 1);
      system.setAttribute(1, "PKG-001", "second", 2);
      system.setAttribute(2, "PKG-001", "first", 3);

      expect(system.getAllAttributes(3, "PKG-001")).toEqual([
        "first(3)",
        "second(2)",
      ]);
    });
  });

  describe("getAttributesByPrefix", () => {
    it("returns the first matching attribute", () => {
      system.setAttribute(0, "PKG-001", "actual", 20);
      system.setAttribute(1, "PKG-001", "address", 30);
      system.setAttribute(2, "PKG-001", "location", 40);

      expect(system.getAttributesByPrefix(3, "PKG-001", "a")).toEqual([
        "actual(20)",
      ]);
    });

    it("returns an empty array when no attribute matches", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);

      expect(system.getAttributesByPrefix(1, "PKG-001", "loc")).toEqual([]);
    });

    it("returns an empty array when the parcel does not exist", () => {
      expect(system.getAttributesByPrefix(0, "PKG-404", "a")).toEqual([]);
    });

    it("returns the first attribute for an empty prefix", () => {
      system.setAttribute(0, "PKG-001", "priority", 4);
      system.setAttribute(1, "PKG-001", "actual", 20);

      expect(system.getAttributesByPrefix(2, "PKG-001", "")).toEqual([
        "priority(4)",
      ]);
    });

    it("uses case-sensitive prefix matching", () => {
      system.setAttribute(0, "PKG-001", "actual", 20);

      expect(system.getAttributesByPrefix(1, "PKG-001", "A")).toEqual([]);
    });
  });
});
