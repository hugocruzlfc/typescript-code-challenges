# Parcel Tracking System

## Description

Implement an in-memory parcel tracking system.

Each parcel has a unique identifier (`parcelId`) and contains several attributes represented as key-value pairs.

- `parcelId`: string
- `attribute`: string
- `value`: number

## Level 1 — Basic Operations

Implement the following operations:

### setAttribute

Sets or overwrites an attribute for a given parcel.

### getAttribute

Returns the value of an attribute. Returns `null` if the parcel or attribute does not exist.

### updateIfMatch

Updates an attribute only when its current value matches `expectedValue`.

Returns `true` if updated, otherwise `false`.

### removeIfMatch

Removes an attribute only when its current value matches `expectedValue`.

Returns `true` if removed, otherwise `false`.

### getAllAttributes

Returns the attributes and values of a parcel as an array of strings.

Expected format: [`attribute(value)`, `attribute(value)`, ...].

### getAttributesByPrefix

Returns attributes matching a given prefix.

Expected format: [`attribute(value)`].

## Implementation Notes

- Data is stored in memory.
- Each parcel has multiple attributes.
- Missing parcels or attributes must be handled correctly.
- Follow the ordering rules specified by the original challenge.
- Timestamp semantics must follow the requirements of each level.
