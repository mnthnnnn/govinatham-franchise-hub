export const franchiseOffer = {
  investment: {
    minimumLakhs: 90,
    maximumCrore: 2,
  },
  spaceSqFt: {
    minimum: 1200,
    maximum: 4000,
  },
  operatingModel: "FICO",
  companyOperated: true,
  expansionRegions: ["Tamil Nadu", "Kerala"] as const,
  agreementTermYears: 5,
  renewable: true,
} as const;

export const investmentTiers = [
  { value: "90-125", label: "₹90L – ₹1.25Cr" },
  { value: "125-175", label: "₹1.25Cr – ₹1.75Cr" },
  { value: "175-200", label: "₹1.75Cr – ₹2Cr" },
] as const;

export const spaceTiers = [
  { value: "1200-2000", label: "1,200–2,000 sq. ft.", minimum: 1200, maximum: 2000 },
  { value: "2000-4000", label: "2,000–4,000 sq. ft.", minimum: 2000, maximum: 4000 },
] as const;

export const faqItems = [
  {
    value: "fico",
    question: "What does the FICO model mean?",
    answer:
      "FICO stands for Franchise Invested, Company Operated. The investor participates in the outlet investment while Govintham manages day-to-day operations and execution.",
  },
  {
    value: "investment",
    question: "What is included in the investment range?",
    answer:
      "The indicative investment range is ₹90 Lakhs–₹2 Crore. A detailed cost plan is shared with qualified prospects so the format, site and setup can be discussed together.",
  },
  {
    value: "space",
    question: "What kind of location and space is required?",
    answer:
      "Govintham is looking for approximately 1,200–4,000 sq. ft. in a high-footfall urban or café location. The final site fit is reviewed with the team.",
  },
  {
    value: "agreement",
    question: "How long is the agreement, and can it be renewed?",
    answer:
      "The reference franchise listing specifies a five-year agreement, with renewal available. Final terms are shared and confirmed directly with the franchise team.",
  },
  {
    value: "onboarding",
    question: "What happens after I enquire?",
    answer:
      "The team can learn more about your investment range and location, discuss the operating model, and walk you through the information needed for a site and opportunity review.",
  },
] as const;