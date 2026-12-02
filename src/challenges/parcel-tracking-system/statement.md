# Parcel Tracking System

## Description

Implement an in-memory parcel tracking system.

The system stores parcels identified by a unique `parcelId`. Each parcel contains multiple attributes represented as key-value pairs.

### Data model

- `parcelId`: string — unique parcel identifier.
- `attribute`: string — attribute name.
- `value`: number — integer attribute value.
- `timestamp`: number — operation timestamp.

---

## Level 1 — Basic Operations

### 1. setAttribute

```ts
setAttribute(
  timestamp: number,
  parcelId: string,
  attribute: string,
  value: number
): void
```

Creates or overwrites an attribute for the specified parcel.

If the parcel does not exist, it must be created.

If the attribute already exists, its value must be overwritten.

### 2. getAttribute

```ts
getAttribute(
  timestamp: number,
  parcelId: string,
  attribute: string
): number | null
```

Returns the current value of the specified attribute.

Returns `null` if:

- The parcel does not exist.
- The requested attribute does not exist.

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

Updates an attribute only if its current value equals `expectedValue`.

Returns:

- `true` if the attribute was successfully updated.
- `false` if the current value does not match or the parcel/attribute does not exist.

### 4. removeIfMatch

```ts
removeIfMatch(
  timestamp: number,
  parcelId: string,
  attribute: string,
  expectedValue: number
): boolean
```

Removes an attribute only if its current value equals `expectedValue`.

Returns:

- `true` if the attribute was successfully removed.
- `false` if the current value does not match or the parcel/attribute does not exist.

---

## Additional Query Operations

### 5. getAllAttributes

```ts
getAllAttributes(
  timestamp: number,
  parcelId: string
): string[]
```

Returns all attributes belonging to the specified parcel.

Each result must follow this format:

`attribute(value)`

Returns an empty array if the parcel does not exist.

### 6. getAttributesByPrefix

```ts
getAttributesByPrefix(
  timestamp: number,
  parcelId: string,
  prefix: string
): string[]
```

Searches for attributes whose names start with the specified prefix.

Returns the first matching attribute in the expected ordering, formatted as:

`attribute(value)`

Returns an empty array if no matching attribute exists or the parcel does not exist.

---

## General Requirements

- Store parcel data in memory.
- Support multiple parcels.
- Support multiple attributes per parcel.
- Allow attribute values to be overwritten.
- Handle missing parcels and attributes safely.
- Preserve the exact method signatures required by the challenge.
- Follow the ordering and timestamp rules specified in the original challenge.
