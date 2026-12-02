// import { describe, it, expect, beforeEach } from "vitest";
// import type { ParcelTrackingSystem } from "../src/parcel-tracking-system.js";

// describe("ParcelTrackingSystem", () => {
//   let system: ParcelTrackingSystem;

//   beforeEach(() => {
//     system = new ParcelTrackingSystem();
//   });

//   it("should set and retrieve an attribute", () => {
//     system.setAttribute(0, "PKG-001", "priority", 4);

//     expect(system.getAttribute(1, "PKG-001", "priority")).toBe(4);
//   });

//   it("should return null for missing parcel", () => {
//     expect(system.getAttribute(0, "PKG-999", "priority")).toBeNull();
//   });

//   it("should overwrite an existing attribute", () => {
//     system.setAttribute(0, "PKG-001", "priority", 4);
//     system.setAttribute(1, "PKG-001", "priority", 9);

//     expect(system.getAttribute(2, "PKG-001", "priority")).toBe(9);
//   });

//   it("should update when expected value matches", () => {
//     system.setAttribute(0, "PKG-001", "priority", 4);

//     expect(system.updateIfMatch(1, "PKG-001", "priority", 4, 9)).toBe(true);

//     expect(system.getAttribute(2, "PKG-001", "priority")).toBe(9);
//   });

//   it("should not update when expected value differs", () => {
//     system.setAttribute(0, "PKG-001", "priority", 4);

//     expect(system.updateIfMatch(1, "PKG-001", "priority", 5, 9)).toBe(false);

//     expect(system.getAttribute(2, "PKG-001", "priority")).toBe(4);
//   });

//   it("should remove an attribute when expected value matches", () => {
//     system.setAttribute(0, "PKG-001", "priority", 4);

//     expect(system.removeIfMatch(1, "PKG-001", "priority", 4)).toBe(true);

//     expect(system.getAttribute(2, "PKG-001", "priority")).toBeNull();
//   });
// });
