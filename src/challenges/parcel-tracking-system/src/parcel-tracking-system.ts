import { ParcelTrackingSystemInterface } from "./parcel-tracking-system-interface.js";

export class ParcelTrackingSystem extends ParcelTrackingSystemInterface {
  private parcels = new Map<string, Map<string, number>>();

  override setAttribute(
    timestamp: number,
    parcelId: string,
    attribute: string,
    value: number,
  ): void {
    if (!this.parcels.has(parcelId)) {
      this.parcels.set(parcelId, new Map());
    }

    this.parcels.get(parcelId)!.set(attribute, value);
  }

  override getAttribute(
    timestamp: number,
    parcelId: string,
    attribute: string,
  ): number | null {
    return this.parcels.get(parcelId)?.get(attribute) ?? null;
  }

  override updateIfMatch(
    timestamp: number,
    parcelId: string,
    attribute: string,
    expectedValue: number,
    newValue: number,
  ): boolean {
    const currentValue = this.getAttribute(timestamp, parcelId, attribute);

    if (currentValue !== expectedValue) {
      return false;
    }

    this.setAttribute(timestamp, parcelId, attribute, newValue);

    return true;
  }

  override removeIfMatch(
    timestamp: number,
    parcelId: string,
    attribute: string,
    expectedValue: number,
  ): boolean {
    const currentValue = this.getAttribute(timestamp, parcelId, attribute);

    if (currentValue !== expectedValue) {
      return false;
    }

    return this.parcels.get(parcelId)!.delete(attribute);
  }

  override getAllAttributes(timestamp: number, parcelId: string): string[] {
    const parcel = this.parcels.get(parcelId);

    if (!parcel) {
      return [];
    }

    return Array.from(parcel.entries()).map(
      ([attribute, value]) => `${attribute}(${value})`,
    );
  }

  override getAttributesByPrefix(
    timestamp: number,
    parcelId: string,
    prefix: string,
  ): string[] {
    const attributes = this.parcels.get(parcelId);

    if (!attributes) {
      return [];
    }

    const firstMatch = [...attributes.entries()]
      .filter(([attribute]) => attribute.startsWith(prefix))
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))[0];

    return firstMatch ? [`${firstMatch[0]}(${firstMatch[1]})`] : [];
  }
}
