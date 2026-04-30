/*
 * Hardcoded fixtures for the office-picker prototype.
 *
 * Shape note: the production `RaceNode` (gp-api/src/elections/types/ballotReady.types.ts)
 * is unnormalized — it's whatever BallotReady returned. This fixture reflects the
 * NORMALIZED, product-owned shape the PRD's hypothesis proposes: clean displayName,
 * explicit level + type enums, flat office-level fields. Same domain, cleaner contract.
 */

export type OfficeLevel = 'Federal' | 'State' | 'Local'
export type PartisanType = 'partisan' | 'nonpartisan'

export interface Office {
  id: string
  displayName: string
  level: OfficeLevel
  type: string
  zip: string
  city?: string
  state: string
  electionYear: number
  electionDate: string
  isPrimary: boolean
  partisanType: PartisanType
  salary?: number
  termLengthYears: number
  description: string
  filingDeadline?: string
}

export const OFFICES: Office[] = [
  // ===== San Antonio, TX 78258 (Stone Oak / North Bexar County) — 2026 =====
  {
    id: 'tx-78258-2026-us-senate',
    displayName: 'U.S. Senate — Texas',
    level: 'Federal',
    type: 'U.S. Senate',
    zip: '78258',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 174000,
    termLengthYears: 6,
    description:
      'Represents Texas in the United States Senate. Votes on federal legislation, confirms judicial and executive appointments, and ratifies treaties.',
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-us-house-21',
    displayName: 'U.S. House — Texas District 21',
    level: 'Federal',
    type: 'U.S. House',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 174000,
    termLengthYears: 2,
    description:
      'Represents Texas Congressional District 21 (north Bexar County, Hill Country, and parts of Travis County) in the U.S. House of Representatives.',
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-attorney-general',
    displayName: 'Texas Attorney General',
    level: 'State',
    type: 'Attorney General',
    zip: '78258',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 153750,
    termLengthYears: 4,
    description:
      "The state's chief legal officer. Defends Texas law in court, issues opinions, and oversees consumer protection and child support enforcement.",
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-state-senate-25',
    displayName: 'Texas State Senate — District 25',
    level: 'State',
    type: 'State Senate',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 7200,
    termLengthYears: 4,
    description:
      'Represents Texas State Senate District 25 (north Bexar, Comal, Kendall, and surrounding Hill Country counties) in the Texas Legislature.',
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-state-house-121',
    displayName: 'Texas State House — District 121',
    level: 'State',
    type: 'State House',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 7200,
    termLengthYears: 2,
    description:
      'Represents Texas State House District 121 (north central San Antonio, including Stone Oak and Alamo Heights) in the Texas Legislature.',
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-bexar-county-judge',
    displayName: 'Bexar County Judge',
    level: 'Local',
    type: 'County Judge',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 215000,
    termLengthYears: 4,
    description:
      "Chief executive of Bexar County and presiding officer of the Commissioners Court. Manages the county's budget, emergency management, and probate court.",
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-bexar-comm-3',
    displayName: 'Bexar County Commissioner — Precinct 3',
    level: 'Local',
    type: 'County Commissioner',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 185000,
    termLengthYears: 4,
    description:
      'Represents Precinct 3 (north San Antonio, including Stone Oak and Encino Park) on the Bexar County Commissioners Court — the legislative and budget body of the county.',
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-bexar-tax-assessor',
    displayName: 'Bexar County Tax Assessor-Collector',
    level: 'Local',
    type: 'Tax Assessor-Collector',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 155000,
    termLengthYears: 4,
    description:
      'Collects property taxes, motor-vehicle registration fees, and voter-registration filings for Bexar County.',
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-bexar-district-clerk',
    displayName: 'Bexar County District Clerk',
    level: 'Local',
    type: 'District Clerk',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 155000,
    termLengthYears: 4,
    description:
      "Custodian of records for Bexar County's district courts. Manages civil, family, and felony case files and the jury system.",
    filingDeadline: '2025-12-08',
  },
  {
    id: 'tx-78258-2026-neisd-place-6',
    displayName: 'North East ISD School Board — Place 6',
    level: 'Local',
    type: 'School Board',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'nonpartisan',
    salary: 0,
    termLengthYears: 4,
    description:
      'At-large Place 6 on the North East Independent School District Board of Trustees. Sets policy, approves the budget, and oversees the superintendent for NEISD — the district that covers most of north San Antonio, including Stone Oak.',
    filingDeadline: '2026-02-13',
  },
  {
    id: 'tx-78258-2026-neisd-place-7',
    displayName: 'North East ISD School Board — Place 7',
    level: 'Local',
    type: 'School Board',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'nonpartisan',
    salary: 0,
    termLengthYears: 4,
    description:
      'At-large Place 7 on the North East ISD Board of Trustees, elected by all district voters.',
    filingDeadline: '2026-02-13',
  },
  {
    id: 'tx-78258-2026-alamo-colleges-5',
    displayName: 'Alamo Colleges District Trustee — District 5',
    level: 'Local',
    type: 'Community College Trustee',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'nonpartisan',
    salary: 0,
    termLengthYears: 6,
    description:
      'Represents District 5 (north Bexar County) on the Alamo Colleges District Board of Trustees, which oversees the five Alamo Colleges (San Antonio College, Northeast Lakeview, Northwest Vista, Palo Alto, St. Philip\'s).',
    filingDeadline: '2026-02-13',
  },

  // ===== San Antonio, TX 78258 — 2028 (presidential cycle, lighter local roster) =====
  {
    id: 'tx-78258-2028-us-president',
    displayName: 'President of the United States',
    level: 'Federal',
    type: 'U.S. President',
    zip: '78258',
    state: 'TX',
    electionYear: 2028,
    electionDate: '2028-11-07',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 400000,
    termLengthYears: 4,
    description:
      'Head of state and head of government of the United States, elected via the Electoral College.',
    filingDeadline: '2027-12-13',
  },
  {
    id: 'tx-78258-2028-us-house-21',
    displayName: 'U.S. House — Texas District 21',
    level: 'Federal',
    type: 'U.S. House',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2028,
    electionDate: '2028-11-07',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 174000,
    termLengthYears: 2,
    description:
      'Represents Texas Congressional District 21 in the U.S. House of Representatives.',
    filingDeadline: '2027-12-13',
  },
  {
    id: 'tx-78258-2028-state-house-121',
    displayName: 'Texas State House — District 121',
    level: 'State',
    type: 'State House',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2028,
    electionDate: '2028-11-07',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 7200,
    termLengthYears: 2,
    description:
      'Represents Texas State House District 121 in the Texas Legislature.',
    filingDeadline: '2027-12-13',
  },
  {
    id: 'tx-78258-2028-bexar-sheriff',
    displayName: 'Bexar County Sheriff',
    level: 'Local',
    type: 'Sheriff',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2028,
    electionDate: '2028-11-07',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 200000,
    termLengthYears: 4,
    description:
      'Chief law enforcement officer of Bexar County. Operates the county jail and provides patrol coverage in unincorporated areas.',
    filingDeadline: '2027-12-13',
  },
  {
    id: 'tx-78258-2028-bexar-da',
    displayName: 'Bexar County District Attorney',
    level: 'Local',
    type: 'District Attorney',
    zip: '78258',
    city: 'San Antonio',
    state: 'TX',
    electionYear: 2028,
    electionDate: '2028-11-07',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 200000,
    termLengthYears: 4,
    description:
      'Chief prosecutor for Bexar County. Prosecutes felony and misdemeanor cases on behalf of the State of Texas.',
    filingDeadline: '2027-12-13',
  },

  // ===== Boston, MA 02108 — 2026 (kept to demo multi-zip behavior) =====
  {
    id: 'ma-02108-2026-governor',
    displayName: 'Governor of Massachusetts',
    level: 'State',
    type: 'Governor',
    zip: '02108',
    state: 'MA',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 222185,
    termLengthYears: 4,
    description:
      'Chief executive of the Commonwealth of Massachusetts. Signs legislation, commands the state National Guard, and appoints judges.',
    filingDeadline: '2026-06-02',
  },
  {
    id: 'ma-02108-2026-us-house-7',
    displayName: 'U.S. House — Massachusetts District 7',
    level: 'Federal',
    type: 'U.S. House',
    zip: '02108',
    city: 'Boston',
    state: 'MA',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 174000,
    termLengthYears: 2,
    description:
      'Represents Massachusetts Congressional District 7 (most of Boston, Cambridge, Somerville) in the U.S. House.',
    filingDeadline: '2026-06-02',
  },
  {
    id: 'ma-02108-2026-state-senate-suffolk',
    displayName: 'Massachusetts State Senate — Suffolk District',
    level: 'State',
    type: 'State Senate',
    zip: '02108',
    city: 'Boston',
    state: 'MA',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'partisan',
    salary: 73655,
    termLengthYears: 2,
    description:
      'Represents the Suffolk District in the Massachusetts State Senate.',
    filingDeadline: '2026-06-02',
  },
  {
    id: 'ma-02108-2026-boston-council-3',
    displayName: 'Boston City Council — District 3',
    level: 'Local',
    type: 'City Council',
    zip: '02108',
    city: 'Boston',
    state: 'MA',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'nonpartisan',
    salary: 103500,
    termLengthYears: 2,
    description:
      'Represents District 3 (Dorchester) on the Boston City Council.',
    filingDeadline: '2026-07-28',
  },
  {
    id: 'ma-02108-2026-boston-council-atlarge',
    displayName: 'Boston City Council — At Large',
    level: 'Local',
    type: 'City Council',
    zip: '02108',
    city: 'Boston',
    state: 'MA',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'nonpartisan',
    salary: 103500,
    termLengthYears: 2,
    description:
      "One of four at-large seats on the Boston City Council, elected citywide.",
    filingDeadline: '2026-07-28',
  },
  {
    id: 'ma-02108-2026-boston-school-committee',
    displayName: 'Boston School Committee — Elected Seat',
    level: 'Local',
    type: 'School Board',
    zip: '02108',
    city: 'Boston',
    state: 'MA',
    electionYear: 2026,
    electionDate: '2026-11-03',
    isPrimary: false,
    partisanType: 'nonpartisan',
    salary: 0,
    termLengthYears: 4,
    description:
      'Member of the Boston School Committee under the proposed elected-board model. Sets policy for Boston Public Schools.',
    filingDeadline: '2026-07-28',
  },
]

// ZIPs the prototype "knows about" — anything else triggers the empty/coverage-gap state.
export const KNOWN_ZIPS: { zip: string; city: string; state: string }[] = [
  { zip: '78258', city: 'San Antonio', state: 'TX' },
  { zip: '02108', city: 'Boston', state: 'MA' },
]

export const getOfficesForZip = (zip: string): Office[] =>
  OFFICES.filter((o) => o.zip === zip)

export const getYearsForZip = (zip: string): number[] =>
  Array.from(new Set(getOfficesForZip(zip).map((o) => o.electionYear))).sort()

export const getLevelsForZipYear = (zip: string, year: number): OfficeLevel[] => {
  const levels = new Set<OfficeLevel>()
  for (const o of OFFICES) {
    if (o.zip === zip && o.electionYear === year) levels.add(o.level)
  }
  const order: OfficeLevel[] = ['Federal', 'State', 'Local']
  return order.filter((l) => levels.has(l))
}

export const getTypesForZipYearLevel = (
  zip: string,
  year: number,
  level: OfficeLevel,
): string[] =>
  Array.from(
    new Set(
      OFFICES.filter(
        (o) => o.zip === zip && o.electionYear === year && o.level === level,
      ).map((o) => o.type),
    ),
  ).sort()
