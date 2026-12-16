export interface LegalVerticalCategory {
  id: string;
  category: string;
  items: string[];
}

export const LEGAL_VERTICALS: LegalVerticalCategory[] = [
  {
    id: "personal-injury-mass-tort",
    category: "Personal Injury / Mass Tort",
    items: [
      "Motor Vehicle Accidents / Auto Accident Injury",
      "Personal Injury",
      "Medical Malpractice",
      "Nursing Home Abuse",
      "Product Liability",
      "Child Birth Injury",
      "Asbestos & Mesothelioma",
      "Vaccination Injury",
      "Diminished Value"
    ]
  },
  {
    id: "employment-law",
    category: "Employment Law",
    items: [
      "Wrongful Termination",
      "Workplace Discrimination",
      "Sexual Harassment",
      "Workplace Harassment / Retaliation",
      "Non-Workplace Discrimination / Harassment"
    ]
  },
  {
    id: "disability-benefits",
    category: "Disability / Benefits",
    items: [
      "SSDI / Social Security Disability",
      "Workers’ Compensation"
    ]
  },
  {
    id: "immigration",
    category: "Immigration",
    items: [
      "Immigration"
    ]
  },
  {
    id: "tax",
    category: "Tax",
    items: [
      "Tax Law"
    ]
  },
  {
    id: "insurance",
    category: "Insurance",
    items: [
      "Insurance Claims"
    ]
  },
  {
    id: "other-consumer-legal",
    category: "Other Consumer Legal",
    items: [
      "Lemon Law",
      "Timeshare",
      "Civil Lawsuit Defense"
    ]
  }
];
