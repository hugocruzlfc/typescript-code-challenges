# Parcel Tracking System

## Description

Implement an in-memory parcel tracking system. Each parcel is identified by a string ID and stores named attributes with numeric values.

The system exposes operations to create and retrieve attributes, conditionally update and remove them, list all attributes, and find an attribute by name prefix.

## Data Model

- `timestamp: number` — supplied to every operation. In this Level 2 implementation it is accepted as part of the API but does not affect storage or query results.
- `parcelId: string` — parcel identifier.
- `attribute: string` — attribute name.
- `value: number` — stored attribute value.
- Each parcel contains at most one current value for a given attribute name.

## Operations

### 1. setAttribute

```ts
setAttribute(
  timestamp: number,
  parcelId: string,
  attribute: string,
  value: number
): void
```

Creates the parcel if it does not exist, then creates or overwrites the specified attribute.

Overwriting an existing attribute changes its value without creating a duplicate entry.

### 2. getAttribute

```ts
getAttribute(
  timestamp: number,
  parcelId: string,
  attribute: string
): number | null
```

Returns the current value of the requested attribute.

Returns `null` when the parcel or attribute does not exist.

### 3. updateIfMatch

```ts
updateIfMatch(
  timestamp: number,
  parcelId: string,
  attribute: string,
  expectedValue: number,
  newValue: number
): boolean
```

Updates the attribute only when its current value equals `expectedValue`.

- Returns `true` when the update is performed.
- Returns `false` when the parcel or attribute does not exist, or its current value differs from `expectedValue`.

### 4. removeIfMatch

```ts
removeIfMatch(
  timestamp: number,
  parcelId: string,
  attribute: string,
  expectedValue: number
): boolean
```

Removes the attribute only when its current value equals `expectedValue`.

- Returns `true` when the attribute is removed.
- Returns `false` when the parcel or attribute does not exist, or its current value differs from `expectedValue`.

### 5. getAllAttributes

```ts
getAllAttributes(
  timestamp: number,
  parcelId: string
): string[]
```

Returns all attributes stored for the parcel. Each item uses the format `attribute(value)`.

- Returns an empty array when the parcel does not exist or has no attributes.
- Results preserve the attribute insertion order of the underlying map. Updating an existing attribute does not change its position.

### 6. getAttributesByPrefix

```ts
getAttributesByPrefix(
  timestamp: number,
  parcelId: string,
  prefix: string
): string[]
```

Finds the first attribute, in insertion order, whose name starts with `prefix`.

- Returns a single formatted item, `attribute(value)`, when a match is found.
- Returns an empty array when the parcel does not exist or no attribute matches.
- An empty prefix matches the first attribute, if one exists.

## General Behaviour and Scope

- Data is held in memory for the lifetime of the system instance.
- Multiple parcels can be stored independently.
- Attribute names are matched exactly and prefix matching is case-sensitive.
- Each parcel stores the latest value for each attribute; historical versions are not retained.
- The timestamp argument is part of each method signature but is not used for time-based history or expiration in this implementation.

## Complexity

Let `n` be the number of attributes in a parcel.

- Attribute lookup, insertion, update and deletion use JavaScript `Map` operations and are O(1) on average.
- Listing all attributes is O(n).
- Prefix lookup is O(n) in the worst case because attributes are checked in insertion order.
