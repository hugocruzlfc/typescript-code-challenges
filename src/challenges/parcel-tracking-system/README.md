# Parcel Tracking System

An in-memory parcel tracking system implemented in TypeScript as part of the TypeScript Code Challenges collection.

## Overview

The system manages parcels identified by a unique ID. Each parcel contains multiple attributes represented as key-value pairs.

The implementation supports:

- Creating and updating parcel attributes.
- Retrieving attribute values.
- Conditional attribute updates.
- Conditional attribute removal.
- Listing all parcel attributes.
- Searching attributes by prefix.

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

The implementation uses a base class:

`ParcelTrackingSystemInterface`

The concrete implementation extends this class:

`ParcelTrackingSystem`

The child class overrides the default methods and provides the actual business logic.

### Data Structure

The system uses a nested JavaScript Map:

```ts
Map<string, Map<string, number>>;
```

Structure:

```text
ParcelTrackingSystem
│
├── PKG-001
│   ├── priority → 4
│   ├── actual → 20
│   └── location → 30
│
└── PKG-002
    ├── priority → 9
    └── zone → 6
```

This structure provides direct access to parcels and their attributes.

## Operations

| Method                | Description                        | Return         |
| --------------------- | ---------------------------------- | -------------- |
| setAttribute          | Creates or overwrites an attribute | void           |
| getAttribute          | Retrieves an attribute value       | number or null |
| updateIfMatch         | Conditionally updates an attribute | boolean        |
| removeIfMatch         | Conditionally removes an attribute | boolean        |
| getAllAttributes      | Lists parcel attributes            | string[]       |
| getAttributesByPrefix | Searches attributes by prefix      | string[]       |

## Example

```ts
const system = new ParcelTrackingSystem();

system.setAttribute(0, "PKG-001", "priority", 4);
system.setAttribute(1, "PKG-001", "actual", 20);
system.setAttribute(2, "PKG-001", "location", 30);

// Retrieve an attribute
system.getAttribute(3, "PKG-001", "priority");
// 4

// Conditional update
system.updateIfMatch(4, "PKG-001", "priority", 4, 9);
// true

// Conditional removal
system.removeIfMatch(5, "PKG-001", "location", 30);
// true

// Retrieve all attributes
system.getAllAttributes(6, "PKG-001");
// ["priority(9)", "actual(20)"]

// Search by prefix
system.getAttributesByPrefix(7, "PKG-001", "a");
// ["actual(20)"]
```

## Implementation Decisions

- **Map:** Used for efficient lookup, insertion and deletion.
- **Nested Map:** Separates parcel identification from attribute storage.
- **Inheritance:** Reuses the method contracts defined by the base class.
- **Method overriding:** Implements the actual behavior in the concrete class.
- **Conditional operations:** Reuse attribute lookup to validate expected values.
- **Prefix matching:** Uses `String.prototype.startsWith()`.

The current implementation stores the latest value of each attribute. It does not maintain historical versions.

## Testing

Tests are implemented using Vitest.

Run the test suite:

```bash
pnpm test:run
```

Run tests in watch mode:

```bash
pnpm test
```

Run TypeScript type checking:

```bash
pnpm check
```

## Concepts Practiced

- TypeScript classes and inheritance.
- Method overriding.
- Type annotations and return types.
- JavaScript Map and nested data structures.
- Array transformations.
- String prefix matching.
- Conditional updates and deletions.
- Unit testing with Vitest.

## Challenge Reference

Original challenge: Parcel Tracking System.

The original requirements are documented in `statement.md`.
