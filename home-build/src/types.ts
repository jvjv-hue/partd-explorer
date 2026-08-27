export type Status =
  | "not-started"
  | "open"
  | "needed"
  | "in-progress"
  | "blocked"
  | "waiting"
  | "complete"
  | "awarded"
  | "contracted"
  | "bidding";

export type OwnerId = "you" | "partner" | "both";

export interface Owner {
  id: OwnerId | string;
  name: string;
  role: string;
  focus: string;
}

export interface Project {
  name: string;
  codeName: string;
  productName: string;
  tagline: string;
  owners: Owner[];
  startedOn: string;
  targetMoveIn: string;
  currentPhaseId: string;
  land: {
    status: string;
    address: string;
    parcel: string;
    acres: number | null;
    jurisdiction: string;
    zoning: string;
    utilities: Record<string, string>;
    notes: string;
  };
  financing: {
    type: string;
    lender: string;
    notes: string;
  };
  workingBudget: number;
  currency: string;
  budgetExcludesLand: boolean;
  budgetIsTemplate: boolean;
  budgetNote: string;
  risks: {
    id: string;
    level: "high" | "medium" | "low";
    title: string;
    detail: string;
  }[];
  cursorHowTo: string[];
}

export interface SiteFile {
  helps: boolean;
  oneLiner: string;
  status: string;
  disclaimer: string;
  parcel: {
    ownerOfRecord: string;
    taxAddress: string;
    surveyTitleAddress: string;
    addressNote: string;
    municipality: string;
    county: string;
    state: string;
    block: string;
    lot: string;
    municode: string;
    deedBook: string;
    deedPage: string;
    ownerMail: string;
    taxClass: string;
    acresGross: number;
    acresNet: number;
    acresSource: string;
    zoningDistrict: string;
    pinelandsManagementArea: string;
  };
  survey: {
    firm: string;
    firmAddress: string;
    phone: string;
    pls: string;
    license: string;
    coa: string;
    job: string;
    drawnBy: string;
    checkedBy: string;
    fieldDate: string;
    planDate: string;
    sheet: string;
    scale: string;
    datum: string;
    file: string;
    preview: string;
    certifiedTo: string;
    notesOnSheet: string[];
    drawing?: string;
    filenameDate?: string;
    sheets: {
      n: number;
      label: string;
      file: string;
      preview: string;
      shows: string;
    }[];
  };
  whatTheSheetShows: string[];
  constraints: {
    id: string;
    level: "high" | "medium" | "low";
    title: string;
    detail: string;
  }[];
  neighbors: { parcel: string; address: string; note: string }[];
  sources: { title: string; url: string | null; file?: string }[];
  stillMissing: string[];
  doNotDoYet: string[];
}

export interface ActionItem {
  id: string;
  title: string;
  detail: string;
  owner: OwnerId;
  phaseId: string;
  due: string | null;
  status: string;
  priority: "now" | "soon" | "later";
}

export interface Decision {
  id: string;
  date: string;
  title: string;
  detail: string;
  owners: string[];
  reversible: boolean;
}

export interface DailyLog {
  id: string;
  date: string;
  weather: string;
  crew: string;
  summary: string;
  workDone: string[];
  delays: string[];
  deliveries: string[];
  visitors: string[];
  photos: string[];
  followUps: string[];
  author: string;
}

export interface BudgetLine {
  id: string;
  code: string;
  name: string;
  phaseId: string;
  estimate: number;
  committed: number;
  spent: number;
  notes: string;
}

export interface Budget {
  currency: string;
  workingTotal: number;
  contingencyLineId: string;
  notes: string;
  draws: {
    id: string;
    name: string;
    percent: number;
    status: string;
    notes: string;
  }[];
  lines: BudgetLine[];
}

export interface Task {
  id: string;
  title: string;
  status: string;
  critical: boolean;
}

export interface Phase {
  id: string;
  number: number;
  name: string;
  summary: string;
  status: string;
  targetStart: string | null;
  targetEnd: string | null;
  holdPoint: string;
  tasks: Task[];
}

export interface Schedule {
  phases: Phase[];
}

export interface Bid {
  vendor: string;
  amount: number;
  date: string;
  notes: string;
}

export interface Trade {
  id: string;
  trade: string;
  category: string;
  neededIn: string;
  status: string;
  company: string;
  contact: string;
  phone: string;
  email: string;
  license: string;
  insuranceCoi: boolean;
  insuranceExpires: string;
  scope: string;
  bids: Bid[];
}

export interface Permit {
  id: string;
  name: string;
  agency: string;
  status: string;
  submitted: string | null;
  issued: string | null;
  expires: string | null;
  notes: string;
}

export interface Inspection {
  id: string;
  name: string;
  phaseId: string;
  status: string;
  dependsOn: string[];
  notes: string;
}

export interface PermitsFile {
  authority: string;
  permitPortal: string;
  notes: string;
  permits: Permit[];
  inspections: Inspection[];
}

export interface PlaybookChapter {
  id: string;
  title: string;
  lead: string;
  sections: { heading: string; body: string }[];
}

export interface JurisdictionPerson {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface Jurisdiction {
  municipality: string;
  county: string;
  state: string;
  pinelands: boolean;
  codeEditionNoted: string;
  municipalCode?: {
    file: string;
    currentThrough: string;
    containsLandDevelopment: boolean;
    note: string;
    chaptersThatMatter: { id: string; title: string; takeaway: string }[];
  };
  sources: { title: string; url: string }[];
  whatThisCodeIs: string[];
  ownerBuilder: Record<string, string | boolean>;
  sequence: string[];
  office: {
    name: string;
    address: string;
    hours: string;
    mainPhone: string;
    people: JurisdictionPerson[];
  };
  inspections: {
    how: string;
    occupancy: string;
    typicalResidential: string[];
  };
  zoningAndLand: {
    zoningPermitFirst: boolean;
    zoningMap: string;
    jointLandUseBoard: string;
    parking: string;
    lotFrontage: string;
    undersizedLots: string;
    grading: string;
    wetlands: string;
    scenicCorridors: string;
    treeRemoval: string;
    dumpster: string;
    districts: { id: string; name: string; notes: string }[];
  };
  pinelandsAndSeptic: Record<string, string>;
  uccPacket: Record<string, string>;
  openQuestionsForTheLot: string[];
}
