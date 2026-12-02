/* eslint-disable @typescript-eslint/no-unused-vars */

export class ParcelTrackingSystemInterface {
  setAttribute(
    timestamp: number,
    parcelId: string,
    attribute: string,
    value: number,
  ): void {
    // Default implementation
  }

  getAttribute(
    timestamp: number,
    parcelId: string,
    attribute: string,
  ): number | null {
    return null;
  }

  updateIfMatch(
    timestamp: number,
    parcelId: string,
    attribute: string,
    expectedValue: number,
    newValue: number,
  ): boolean {
    return false;
  }

  removeIfMatch(
    timestamp: number,
    parcelId: string,
    attribute: string,
    expectedValue: number,
  ): boolean {
    return false;
  }

  getAllAttributes(timestamp: number, parcelId: string): string[] {
    return [];
  }

  getAttributesByPrefix(
    timestamp: number,
    parcelId: string,
    prefix: string,
  ): string[] {
    return [];
  }
}
