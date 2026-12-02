# Parcel Tracking System

An in-memory parcel tracking system implemented in TypeScript as part of the [TypeScript Code Challenges](https://github.com/hugocruzlfc/typescript-code-challenges) collection.

## Overview

The system stores parcels by ID. Each parcel contains named attributes with numeric values.

Implemented operations:

- `setAttribute` — create a parcel and set or overwrite an attribute.
- `getAttribute` — retrieve an attribute value.
- `updateIfMatch` — update an attribute only when its current value matches an expected value.
- `removeIfMatch` — remove an attribute only when its current value matches an expected value.
- `getAllAttributes` — list all attributes in the parcel.
- `getAttributesByPrefix` — return the first attribute whose name starts with a prefix.

See [statement.md](./statement.md) for the complete functional specification and method signatures.

## Project Structure

```text
parcel-tracking-system/
├── README.md
├── statement.md
├── src/
│   ├── parcel-tracking-system-interface.ts
│   └── parcel-tracking-system.ts
└── tests/
    └── parcel-tracking-system.test.ts
```

## Architecture

### Inheritance

`ParcelTrackingSystemInterface` provides the base class and method signatures with default implementations.

`ParcelTrackingSystem` extends the base class and overrides its methods with the actual behaviour.

### Data Structure

The implementation uses a nested map:

```ts
Map<string, Map<string, number>>
```

- The outer map associates each `parcelId` with its parcel.
- The inner map associates each attribute name with its numeric value.

Example:

```text
ParcelTrackingSystem
├── PKG-001
│   ├── priority → 4
│   ├── actual → 20
│   └── location → 30
└── PKG-002
    ├── priority → 9
    └── zone → 6
```

This allows direct average-time lookup by parcel ID and attribute name.

## Usage

```ts
import { ParcelTrackingSystem } from "./src/parcel-tracking-system.js";

const system = new ParcelTrackingSystem();

system.setAttribute(0, "PKG-001", "priority", 4);
system.setAttribute(1, "PKG-001", "actual", 20);
system.setAttribute(2, "PKG-001", "location", 30);

system.getAttribute(3, "PKG-001", "priority");
// 4

system.updateIfMatch(4, "PKG-001", "priority", 4, 9);
// true

system.removeIfMatch(5, "PKG-001", "location", 30);
// true

system.getAllAttributes(6, "PKG-001");
// ["priority(9)", "actual(20)"]

system.getAttributesByPrefix(7, "PKG-001", "a");
// ["actual(20)"]
```

## Behaviour and Limitations

- Parcels and attributes are stored in memory.
- Attribute names are unique within a parcel.
- Updating an existing attribute preserves its insertion position.
- `getAllAttributes` preserves insertion order.
- `getAttributesByPrefix` returns the first matching attribute in insertion order, not every match.
- Prefix matching is case-sensitive.
- Missing parcels and attributes are handled without throwing errors.
- The timestamp parameter is accepted by every operation but is not used to store historical states or implement time-based behaviour.
- Removing an attribute does not remove its parcel from the outer map.

These behaviours describe the current implementation; they should not be confused with additional requirements from a different challenge level.

## Complexity Analysis

Let `n` be the number of attributes in the target parcel.

| Operation | Average / worst-case time | Notes |
| --- | --- | --- |
| `setAttribute` | O(1) average | Map insertion or overwrite |
| `getAttribute` | O(1) average | Two map lookups |
| `updateIfMatch` | O(1) average | Lookup followed by update |
| `removeIfMatch` | O(1) average | Lookup followed by deletion |
| `getAllAttributes` | O(n) | Visits every attribute |
| `getAttributesByPrefix` | O(n) worst case | Stops at the first match |

The nested map uses O(p + a) space, where `p` is the number of parcels and `a` is the total number of stored attributes.

## Testing

Tests use [Vitest](https://vitest.dev/).

From the repository root:

```bash
pnpm test:run
```

Run in watch mode:

```bash
pnpm test
```

Run TypeScript type checking:

```bash
pnpm check
```

## Concepts Practiced

- TypeScript classes, inheritance and method overriding.
- Explicit parameter and return types.
- Nested `Map` data structures.
- Conditional updates and deletions.
- Array iteration and transformation.
- String prefix matching with `startsWith`.
- Unit testing and edge-case coverage with Vitest.
