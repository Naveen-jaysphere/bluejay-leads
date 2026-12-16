export interface VerticalDetail {
  slug: string;
  aliases?: string[];
  title: string;
  shortTitle: string;
  category: string;
  badge: string;
  tagline: string;
  overview: string;
  keyStats: { label: string; value: string; sub: string }[];
  qualificationChecklist: { title: string; desc: string }[];
  negativeDisqualifiers: string[];
  intakeFields: string[];
  deliveryChannels: string[];
  targetAudience: string;
  faqList: { q: string; a: string }[];
}

export const VERTICAL_DETAILS: VerticalDetail[] = [
  {
    slug: 'workers-comp-leads',
    aliases: ['workers-compensation', 'workers-comp', 'workers-compensation-leads'],
    title: "Workers' Compensation Leads for Law Firms",
    shortTitle: "Workers' Compensation",
    category: "Disability / Benefits",
    badge: "100% Exclusive Claimants • No Retainer Fees",
    tagline: "Pre-screened workplace injury claimants actively seeking attorney representation.",
    overview: "Pre-screened claimants injured within the course and scope of employment. Every claimant is verified for on-the-job occurrence, timely reporting to their employer, active medical treatment, and confirmed unrepresented status before real-time delivery to your firm's CRM.",
    keyStats: [
      { label: "Exclusivity", value: "100% Exclusive", sub: "Delivered strictly to 1 law firm" },
      { label: "Delivery Speed", value: "< 60 Seconds", sub: "Real-time CRM webhook or call bridge" },
      { label: "Credit Window", value: "72 Hours", sub: "Automatic replacement for bad criteria" },
      { label: "Compliance", value: "FCC 1:1 Mandate", sub: "Jornaya & TrustedForm certified" }
    ],
    qualificationChecklist: [
      {
        title: "Injury Occurred in Scope of Employment",
        desc: "Claimant suffered an acute physical injury or occupational illness directly while performing job duties for their employer."
      },
      {
        title: "Reported to Employer / Claim Filed",
        desc: "The incident has been reported to supervisor or management within the statutory notification window, or benefits were denied/delayed."
      },
      {
        title: "Active Medical Treatment Sought",
        desc: "Claimant has sought medical evaluation (ER, urgent care, occupational clinic, or specialist) or requires ongoing care."
      },
      {
        title: "Unrepresented by Legal Counsel",
        desc: "Verified that the claimant does not have an active attorney of record on the matter and is seeking independent legal representation."
      },
      {
        title: "Within State Statute of Limitations",
        desc: "The workplace accident date or date of injury manifestation falls well within your target state's statutory filing cutoff."
      }
    ],
    negativeDisqualifiers: [
      "Already signed retainer with an existing attorney",
      "Injury occurred off-the-clock or outside employment scope",
      "Independent contractor without statutory workers' compensation coverage",
      "Accident date past state statute of limitations",
      "Minor first-aid only with no medical bills or missed work time",
      "Outside your firm's licensed state bar jurisdiction"
    ],
    intakeFields: [
      "Employer Name & Industry",
      "Exact Date & Location of Workplace Accident",
      "Specific Body Parts Injured & Diagnosis",
      "Whether Incident Was Reported in Writing",
      "Worker's Compensation Claim Status (Pending, Denied, or Not Filed)",
      "Time Missed from Work & Wage Loss Status",
      "Current Treating Physician or Clinic",
      "Verified Mobile Number (SMS OTP Authenticated)"
    ],
    deliveryChannels: [
      "Lead Docket Webhook & Field Mapping",
      "Filevine API / Intake Direct",
      "Clio Grow Webhook",
      "Litify / Salesforce Case Insertion",
      "Warm Live Inbound Transfer (2-minute transfer bridge)"
    ],
    targetAudience: "Plaintiff workers' compensation attorneys and claimant advocacy firms looking to scale retainable claims without paying upfront advertising retainers.",
    faqList: [
      {
        q: "What if a delivered workers' compensation claimant already has a lawyer?",
        a: "Every lead comes with our 72-hour quality guarantee. If the claimant is represented or gives invalid contact information, report it in your dashboard for an instant replacement credit."
      },
      {
        q: "Can we restrict delivery to specific counties or metro areas?",
        a: "Yes. You define your exact state bar footprint, targeted counties, and daily volume cap (e.g. 5 leads per day across specific judicial districts)."
      },
      {
        q: "Are these leads shared with any other law firm?",
        a: "Never. All Blue Jay Leads inquiries are 100% exclusive and routed directly to your firm's CRM or intake team."
      }
    ]
  },
  {
    slug: 'employment-law-leads',
    aliases: ['employment-law', 'workplace-law'],
    title: "Employment Law Leads for Law Firms",
    shortTitle: "Employment Law",
    category: "Employment Law",
    badge: "Wrongful Termination • Wage & Hour • Discrimination",
    tagline: "High-value plaintiff employment law cases screened for liability, evidence, and clear termination dates.",
    overview: "Pre-screened employees who have experienced unlawful termination, workplace retaliation, sexual harassment, protected-class discrimination, or unpaid overtime and meal break violations. Inquiries are filtered for actionable liability, documented employment records, and unrepresented status.",
    keyStats: [
      { label: "Target Claims", value: "Wrongful Term", sub: "Retaliation, discrimination & wage" },
      { label: "Company Size", value: "15+ Employees", sub: "Meeting federal & state statutory minimums" },
      { label: "Exclusive Routing", value: "1:1 Delivery", sub: "Zero co-brokering or auctioning" },
      { label: "Documentation", value: "Verified Intake", sub: "Termination date & documentation status" }
    ],
    qualificationChecklist: [
      {
        title: "Clear Adverse Employment Action",
        desc: "Claimant was wrongfully terminated, demoted, constructively discharged, or subjected to retaliatory hostile work environment."
      },
      {
        title: "Protected Class or Whistleblower Nexus",
        desc: "Action tied to race, sex/gender, pregnancy, age (40+), disability, medical leave (FMLA/CFRA), or reporting illegal conduct."
      },
      {
        title: "Company Threshold Requirements",
        desc: "Employer meets statutory thresholds (Title VII 15+ employees, ADEA 20+ employees, or state-specific minimums)."
      },
      {
        title: "Actionable Timeline / EEOC Window",
        desc: "Termination or adverse incident occurred within statutory filing windows (180/300 days for EEOC or state FEHA/CRD guidelines)."
      },
      {
        title: "No Existing Counsel / Not Yet Signed",
        desc: "Claimant is unrepresented and actively seeking contingency legal representation."
      }
    ],
    negativeDisqualifiers: [
      "Voluntary resignation without constructive discharge grounds",
      "Claimant already hired an employment attorney",
      "Incident past state statute of limitations or EEOC filing window",
      "At-will termination with zero protected class or whistleblowing element",
      "Company has fewer than statutory minimum employees",
      "Claimant already signed a severance release agreement with full waiver"
    ],
    intakeFields: [
      "Employer Name & Estimated Total Headcount",
      "Dates of Employment (Start Date to Separation Date)",
      "Job Title, Hourly/Salary Rate, and Average Weekly Hours",
      "Stated Reason for Termination vs Actual Alleged Reason",
      "Protected Category or Whistleblower Event (FMLA, OSHA, Wage Complaint)",
      "Written Documentation or Witness Availability (Emails, Texts, Performance Reviews)",
      "Whether Severance Was Offered or Signed",
      "EEOC / State Department of Fair Employment Filing Status"
    ],
    deliveryChannels: [
      "Real-time CRM Webhook (Lead Docket, Filevine, Litify)",
      "Direct Legal Email Notification with Full Intake Brief",
      "Live Warm Call Transfer to Intake Coordinator"
    ],
    targetAudience: "Plaintiff employment litigation law firms seeking actionable individual termination cases and multi-plaintiff wage/hour opportunities.",
    faqList: [
      {
        q: "How do you screen out employees who voluntarily quit?",
        a: "Our intake screening logic specifically checks the separation method. If voluntary, it requires verification of intolerable working conditions (constructive discharge) or unpaid wage issues before qualifying."
      },
      {
        q: "Can we receive wage & hour class action leads as well as single plaintiff?",
        a: "Yes. When employees report company-wide meal break denial or off-the-clock work, those flags are passed directly in your intake payload."
      }
    ]
  },
  {
    slug: 'lemon-law-leads',
    aliases: ['lemon-law', 'auto-warranty-leads'],
    title: "Lemon Law Leads for Law Firms",
    shortTitle: "Lemon Law",
    category: "Other Consumer Legal",
    badge: "Defective Vehicles • Warranty Claims • Prescreened",
    tagline: "High-margin vehicle defect and statutory lemon law claimants ready for immediate representation.",
    overview: "Pre-screened vehicle owners and lessees dealing with persistent defects and unresolved warranty claims. Inquiries are verified for vehicle make/model, purchase or lease status, active warranty coverage, and documented repair history or qualifying time out of service.",
    keyStats: [
      { label: "Repair History", value: "Documented", sub: "Repeat attempts or cumulative days out of service" },
      { label: "Warranty Status", value: "Active Warranty", sub: "Under original factory or certified warranty" },
      { label: "Attorneys' Fees", value: "Fee-Shifting", sub: "Statutory recovery paid by manufacturer" },
      { label: "Delivery", value: "Instant", sub: "Direct CRM delivery with VIN & repair history" }
    ],
    qualificationChecklist: [
      {
        title: "Qualifying Vehicle Year & Mileage",
        desc: "Recent model year passenger vehicle, truck, SUV, or RV with verifiable mileage still under manufacturer warranty."
      },
      {
        title: "Substantial Defect Impairing Use/Safety",
        desc: "Transmission hesitation, engine failure, electrical failure, braking defect, steering lock, or repeated check engine warnings."
      },
      {
        title: "Documented Repair History Available",
        desc: "Claimant took the vehicle to an authorized dealership or certified repair facility for repeat attempts for the same defect (or substantial safety issues)."
      },
      {
        title: "Days Out of Service Verification",
        desc: "Vehicle remained in repair facility custody for substantial cumulative days or statutory qualifying thresholds during the warranty period."
      },
      {
        title: "Purchased or Leased at Retail",
        desc: "Claimant is the registered owner or lessee; vehicle is not salvage or total loss."
      }
    ],
    negativeDisqualifiers: [
      "Vehicle purchased as-is with zero manufacturer or dealer warranty",
      "Defect caused by unauthorized aftermarket modifications or user collision",
      "Vehicle only brought in once with no repeat repair attempts",
      "Claimant already accepted a buyback settlement directly from the automaker",
      "Already represented by an attorney",
      "Commercial heavy fleet vehicles outside state lemon law statute"
    ],
    intakeFields: [
      "Vehicle Year, Make, Model & Current Mileage",
      "Purchase Date & Financing Status (Financed, Leased, or Cash)",
      "Primary Defect Description (Transmission, Engine, Brakes, Infotainment, Electrical)",
      "Total Number of Dealership Repair Visits",
      "Name of Dealerships Performing Service",
      "Total Cumulative Days in the Shop",
      "Whether Repair Orders/Invoices Are Available",
      "VIN (Vehicle Identification Number if available)"
    ],
    deliveryChannels: [
      "Direct Legal CRM Integration (Filevine, Lead Docket, Clio)",
      "Instant SMS + Email Notification to Lemon Law Intake Coordinator",
      "Live Transfer Available for Qualified Consumers"
    ],
    targetAudience: "Lemon law and consumer protection law firms seeking high-volume, quick-resolving vehicle repurchase and statutory buyback cases.",
    faqList: [
      {
        q: "Do you verify that repair orders exist?",
        a: "Yes. Our intake questions confirm that the consumer retained written dealership service records before routing the lead to your firm."
      },
      {
        q: "What states do you generate Lemon Law leads for?",
        a: "We deliver statewide campaigns across California (Song-Beverly Consumer Warranty Act), Florida, Texas, New York, Pennsylvania, and all 50 states under the federal Magnuson-Moss Warranty Act."
      }
    ]
  },
  {
    slug: 'mva-leads',
    aliases: ['mva', 'MVA-leads', 'auto-accident-leads', 'car-accident-leads'],
    title: "Motor Vehicle Accident (MVA) Leads for Law Firms",
    shortTitle: "MVA & Auto Accident",
    category: "Personal Injury / Mass Tort",
    badge: "Clear Liability • Recent Incident • Zero Ad Waste",
    tagline: "High-retainer auto accident claimant inquiries screened for injury, insurance, and clear adverse liability.",
    overview: "Exclusive motor vehicle accident claimant inquiries screened for recent incident dates within statutory limits, clear adverse liability, prompt medical care, and confirmed unrepresented status.",
    keyStats: [
      { label: "Liability Screener", value: "Clear Adverse", sub: "Rear-ends, t-bones & failure to yield" },
      { label: "Medical Treatment", value: "< 72 Hours", sub: "ER, urgent care, EMS or hospital" },
      { label: "Exclusivity", value: "100% Exclusive", sub: "Never shared with competitors" },
      { label: "Delivery Speed", value: "Real-Time", sub: "Direct CRM webhook or live transfer" }
    ],
    qualificationChecklist: [
      {
        title: "Incident Within State Statute of Limitations",
        desc: "Accident occurred recently (typically within the last 12-24 months) with ample time for filing and discovery."
      },
      {
        title: "Clear Adverse Liability (Not at Fault)",
        desc: "Claimant was the non-fault driver, passenger, pedestrian, or cyclist injured due to another driver's negligence."
      },
      {
        title: "Objective Medical Treatment Documented",
        desc: "Claimant received medical care at emergency room, urgent care facility, or primary clinic within 72 hours of crash."
      },
      {
        title: "Property Damage & Physical Injuries",
        desc: "Documented physical bodily injuries (fractures, concussions, spinal disc damage, whiplash, lacerations) and vehicle damage."
      },
      {
        title: "Unrepresented Status Verified",
        desc: "Confirmed that no attorney has been retained and no insurance release has been executed."
      }
    ],
    negativeDisqualifiers: [
      "Claimant cited at-fault by responding law enforcement",
      "Single-vehicle crash with zero third-party liability",
      "Accident occurred more than 2 years ago (past statute cutoff)",
      "Zero medical treatment or property damage",
      "Claimant already signed a full release with the at-fault insurance carrier",
      "Already represented by another personal injury law firm"
    ],
    intakeFields: [
      "Crash Date, Time & City/State Location",
      "Role in Accident (Driver, Passenger, Pedestrian, Motorcyclist)",
      "Manner of Collision (Rear-end, T-Bone, Head-on, Rollover, Hit & Run)",
      "Police Department & Police Report Number",
      "Medical Facilities Attended (EMS, ER, Urgent Care)",
      "Diagnosis & Injury Summary",
      "At-Fault Driver Insurance Carrier (if known)",
      "Damage Condition of Claimant's Vehicle"
    ],
    deliveryChannels: [
      "Instant Lead Docket Webhook Integration",
      "Filevine Case Ingestion API",
      "Clio Grow Webhook",
      "Litify Legal Operating System",
      "Warm Live Phone Bridge (Inbound Live Call Transfer)"
    ],
    targetAudience: "Plaintiff personal injury law firms and trial attorneys looking to build consistent, predictable caseloads of retainable auto accident cases.",
    faqList: [
      {
        q: "What collision types do you target for MVA leads?",
        a: "We prioritize rear-end impacts, t-bone collisions, red light runners, distracted driver crashes, and commercial truck collisions where liability is established by police report or physical evidence."
      },
      {
        q: "Do you verify insurance coverage before delivery?",
        a: "Our intake screening captures policy numbers and carrier names when available from the crash exchange or police report, screening out uninsured motorists unless your firm purchases UM/UIM claims."
      }
    ]
  },
  {
    slug: 'personal-injury-leads',
    aliases: ['personal-injury', 'pi-leads', 'premises-liability'],
    title: "Personal Injury Leads for Law Firms",
    shortTitle: "Personal Injury",
    category: "Personal Injury / Mass Tort",
    badge: "Premises Liability • Slip & Fall • Catastrophic Injury",
    tagline: "Vetted premises liability, catastrophic injury, and wrongful death claimants ready to retain counsel.",
    overview: "Screened premises liability, slip and fall, construction accident, and personal injury inquiries. Every claimant is verified for clear third-party notice, documented physical injuries, incident date within statute of limitations, and absence of existing counsel.",
    keyStats: [
      { label: "Target Cases", value: "Premises & PI", sub: "Slip & falls, dog bites & accidents" },
      { label: "Notice Screened", value: "Verified", sub: "Incident reported to property owner" },
      { label: "Exclusivity", value: "100% Exclusive", sub: "Direct to your firm's intake desk" },
      { label: "Turnaround", value: "< 24 Hours", sub: "Active pipeline within 1 business day" }
    ],
    qualificationChecklist: [
      {
        title: "Notice & Incident Reporting",
        desc: "Incident reported to commercial property owner, store manager, landlord, or animal control with written report."
      },
      {
        title: "Verifiable Hazardous Condition",
        desc: "Wet floor without signage, broken staircase, code violation, unrestrained animal, or structural defect."
      },
      {
        title: "Immediate Medical Care Documented",
        desc: "Claimant treated at ER, urgent care, or specialist for documented fractures, tears, head trauma, or soft tissue injuries."
      },
      {
        title: "No Existing Counsel",
        desc: "100% unrepresented claimants actively searching for experienced personal injury representation."
      }
    ],
    negativeDisqualifiers: [
      "Accident occurred on claimant's own residential property",
      "No medical treatment sought within reasonable timeframe",
      "Incident occurred outside applicable state statute of limitations",
      "Claimant already retained representation",
      "Minor scrape or bruise with no ongoing medical care"
    ],
    intakeFields: [
      "Incident Date, Time & Precise Location",
      "Property Type (Retail Store, Apartment Complex, Municipal Sidewalk, Private Commercial)",
      "Hazard Description (Liquid Spill, Broken Handrail, Icy Walkway, Dog Bite)",
      "Incident Report Confirmation & Management Name",
      "Emergency Medical Care & Treating Facility",
      "Injuries Sustained (Fractures, Torn Ligaments, Lacerations, TBI)",
      "Witness Names & Photo/Video Evidence Availability"
    ],
    deliveryChannels: ["Lead Docket", "Filevine", "Clio", "Litify", "Live Call Bridge"],
    targetAudience: "Plaintiff personal injury law firms handling premises liability, slip & falls, dog bites, and general tort claims.",
    faqList: [
      {
        q: "Do you filter for commercial vs residential premises?",
        a: "Yes. You can specify whether your firm only accepts commercial property premises claims or also handles residential landlord-tenant injury claims."
      }
    ]
  },
  {
    slug: 'mass-tort-leads',
    aliases: ['mass-tort', 'mass-torts', 'defective-drugs', 'toxic-torts'],
    title: "Mass Tort Leads for Law Firms",
    shortTitle: "Mass Tort",
    category: "Personal Injury / Mass Tort",
    badge: "Defective Drugs • Medical Devices • Toxic Exposure",
    tagline: "High-volume multi-state mass tort claimants qualified under strict criteria matrices.",
    overview: "Verified mass tort claimants meeting explicit diagnosis dates, product exposure periods, and medical documentation thresholds across active pharmaceutical, medical device, and environmental exposure dockets.",
    keyStats: [
      { label: "Active Dockets", value: "10+ Dockets", sub: "Pharma, devices & toxic exposure" },
      { label: "Verification", value: "Multi-Tier", sub: "Diagnosis & exposure timeline confirmed" },
      { label: "Consent Tokens", value: "100% Audit", sub: "Full Jornaya & TrustedForm telemetry" },
      { label: "Volume Pacing", value: "50-500+/mo", sub: "Flexible caps & customized delivery" }
    ],
    qualificationChecklist: [
      {
        title: "Confirmed Product or Chemical Exposure",
        desc: "Documented usage of targeted prescription drug, medical device implant, or verified geographical toxic exposure."
      },
      {
        title: "Qualifying Medical Diagnosis",
        desc: "Formal medical diagnosis of specified condition (e.g., cancer, organ failure, revision surgery) meeting docket criteria."
      },
      {
        title: "Statutory & Exposure Windows",
        desc: "Exposure and diagnosis occurred within the active multidistrict litigation (MDL) parameters and statute cutoffs."
      },
      {
        title: "No Prior Legal Retainer",
        desc: "Claimant has not signed a retainer with another mass tort steering committee firm or plaintiff lawyer."
      }
    ],
    negativeDisqualifiers: [
      "No documented medical diagnosis matching targeted litigation",
      "Product exposure occurred outside active docket date ranges",
      "Claimant already enrolled with another mass tort firm",
      "Statute of limitations expired prior to filing"
    ],
    intakeFields: [
      "Specific Product / Drug / Toxin Name",
      "Dates of Usage / Exposure Duration",
      "Date of First Diagnosis & Diagnosing Facility",
      "Treating Physicians & Medical Records Authorization Status",
      "Summary of Impairments, Surgeries & Hospitalizations",
      "Claimant Identification & Power of Attorney Status (if filing for deceased relative)"
    ],
    deliveryChannels: ["API Webhook", "Lead Docket", "Salesforce Litify", "Encrypted Batch Export"],
    targetAudience: "National litigation firms, steering committee members, and trial practices building substantial mass tort dockets.",
    faqList: [
      {
        q: "Can Blue Jay Leads provide signed retainers or just qualified inquiries?",
        a: "We provide both: pre-qualified real-time inquiries for your intake team, or turnkey electronic retainers executed via our licensed legal intake partners."
      }
    ]
  },
  {
    slug: 'ssdi-disability-leads',
    aliases: ['ssdi-leads', 'disability-leads', 'social-security-disability'],
    title: "SSDI & Social Security Disability Leads",
    shortTitle: "SSDI & Disability",
    category: "Disability / Benefits",
    badge: "Initial Filings • Hearing Level Appeals • Screened Work Credits",
    tagline: "Pre-screened claimants who can no longer work, seeking legal representation for Social Security Disability claims.",
    overview: "Pre-screened claimants actively pursuing SSDI and SSI benefits. Inquiries are verified to confirm individuals are below retirement age, unable to engage in substantial work due to medical impairment, under active physician care, and unrepresented.",
    keyStats: [
      { label: "Target Age", value: "Age 21-62", sub: "Below full retirement age" },
      { label: "Work History", value: "5 of 10 Years", sub: "Likely SSDI insured work credits" },
      { label: "Medical Care", value: "Active", sub: "Doctor treatment within 6 months" },
      { label: "Exclusivity", value: "1:1 Delivery", sub: "Zero lead recycling" }
    ],
    qualificationChecklist: [
      {
        title: "Medical Condition Preventing Substantial Work",
        desc: "Physical or psychiatric impairment expected to last at least 12 months or result in death."
      },
      {
        title: "Out of Work Status",
        desc: "Claimant has been out of work or earning below Substantial Gainful Activity (SGA) threshold."
      },
      {
        title: "Recent Medical Records Available",
        desc: "Claimant is treating with a medical doctor, psychologist, or hospital clinic documenting functional limitations."
      },
      {
        title: "Unrepresented Claimant",
        desc: "Verified that claimant does not have an attorney or non-attorney representative of record with the SSA."
      }
    ],
    negativeDisqualifiers: [
      "Currently working full-time above SGA limits",
      "Over full retirement age (67+)",
      "Already represented by an attorney or disability advocacy firm",
      "Zero medical treatment for reported conditions"
    ],
    intakeFields: [
      "Age & Date of Birth",
      "Date Last Worked & Former Occupation",
      "Primary Disabling Condition(s)",
      "Treating Physician / Medical Clinic Information",
      "SSA Application Stage (Not yet applied, Initial Denial, Request for Hearing, Appeals Council)",
      "Whether Receiving Workers' Compensation or Other Benefits"
    ],
    deliveryChannels: ["CRM Direct Webhook", "Email Intake Alert", "Warm Phone Bridge"],
    targetAudience: "Social security disability attorneys and national legal advocacy organizations.",
    faqList: [
      {
        q: "Do you supply both initial applicants and hearing-level appeals?",
        a: "Yes. You can configure your intake delivery to accept initial claims, reconsideration denials, or hearing requests before an Administrative Law Judge (ALJ)."
      }
    ]
  },
  {
    slug: 'medical-malpractice-leads',
    aliases: ['med-mal-leads', 'medical-malpractice'],
    title: "Medical Malpractice Leads for Law Firms",
    shortTitle: "Medical Malpractice",
    category: "Personal Injury / Mass Tort",
    badge: "Surgical Errors • Misdiagnosis • Permanent Harm",
    tagline: "High-value catastrophic medical negligence claims screened for expert affidavit viability.",
    overview: "Pre-screened medical negligence inquiries evaluated for objective standard-of-care deviations, permanent physical injuries, and compliance with statutory filing windows and pre-suit notice requirements.",
    keyStats: [
      { label: "Harm Severity", value: "Catastrophic", sub: "Permanent injury, revision surgery or wrongful death" },
      { label: "Care Deviation", value: "Screened", sub: "Surgical, birth injury, delayed diagnosis" },
      { label: "Statute Check", value: "Verified", sub: "Well within state medical tort window" },
      { label: "Exclusivity", value: "100% Exclusive", sub: "Routed exclusively to 1 litigation firm" }
    ],
    qualificationChecklist: [
      {
        title: "Severe Permanent Injury or Death",
        desc: "Brain damage, birth trauma, organ perforation, paralysis, amputation, or wrongful death directly caused by medical negligence."
      },
      {
        title: "Standard of Care Violation",
        desc: "Surgical instrument left in body, wrong-site surgery, documented failure to diagnose acute condition, or medication overdose."
      },
      {
        title: "Complete Medical Records Accessible",
        desc: "Claimant is prepared to request and provide operative reports, pathology results, and discharge summaries."
      },
      {
        title: "Unrepresented by Counsel",
        desc: "No medical malpractice attorney has been retained or declined the case after record review."
      }
    ],
    negativeDisqualifiers: [
      "Known accepted surgical risk without provider negligence",
      "Minor complication that resolved fully with zero ongoing impairment",
      "Incident past state medical malpractice statute of repose",
      "Case already reviewed and formally declined by other med-mal experts"
    ],
    intakeFields: [
      "Hospital / Clinic Name & Treating Physician",
      "Procedure Date & Underlying Medical Condition",
      "Alleged Act of Negligence (Misdiagnosis, Surgical Error, Medication)",
      "Resulting Permanent Injury or Impairment",
      "Corrective Surgeries or Additional Hospitalizations",
      "Status of Medical Records"
    ],
    deliveryChannels: ["Direct Encrypted CRM Webhook", "Litify Case Ingestion", "Secure Legal Portal"],
    targetAudience: "Established medical malpractice and catastrophic injury trial firms.",
    faqList: [
      {
        q: "Do you filter out known accepted surgical risks?",
        a: "Yes. Our intake screening algorithms specifically ask about documented post-op findings and corrective revision surgeries to filter out standard complications."
      }
    ]
  }
];

export function getVerticalBySlug(slug: string): VerticalDetail | undefined {
  const normalized = slug.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
  return VERTICAL_DETAILS.find(v => {
    if (v.slug.toLowerCase() === normalized) return true;
    if (v.aliases && v.aliases.some(a => a.toLowerCase() === normalized)) return true;
    // Allow matching e.g. "mva" or "mva-leads"
    return false;
  });
}
