import { describe, expect, it } from "vitest";

import { franchiseOffer } from "@/lib/govintham";

describe("Govintham franchise offer", () => {
  it("keeps the minimum investment at ₹90 Lakhs", () => {
    expect(franchiseOffer.investment.minimumLakhs).toBe(90);
  });

  it("keeps the maximum investment at ₹2 Crore", () => {
    expect(franchiseOffer.investment.maximumCrore).toBe(2);
  });

  it("requires between 1,200 and 4,000 square feet", () => {
    expect(franchiseOffer.spaceSqFt.minimum).toBe(1200);
    expect(franchiseOffer.spaceSqFt.maximum).toBe(4000);
  });

  it("uses the FICO company-operated model", () => {
    expect(franchiseOffer.operatingModel).toBe("FICO");
    expect(franchiseOffer.companyOperated).toBe(true);
  });

  it("focuses expansion on Tamil Nadu and Kerala", () => {
    expect(franchiseOffer.expansionRegions).toEqual(["Tamil Nadu", "Kerala"]);
  });

  it("reflects the five-year renewable agreement listed for the brand", () => {
    expect(franchiseOffer.agreementTermYears).toBe(5);
    expect(franchiseOffer.renewable).toBe(true);
  });
});