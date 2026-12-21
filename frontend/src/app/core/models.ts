export type Role = 'admin' | 'lider' | 'projetista' | 'visualizador';

export type EditionStatus = 'PREPARATION' | 'ACTIVE' | 'CLOSED';
export interface PublicEdition { year: number; locality: string; }
export interface Edition {
  id: number;
  year: number;
  name: string;
  locality: string;
  startsOn?: string;
  endsOn?: string;
  status: EditionStatus;
  createdAt: string;
}

export interface UserPrincipal {
  id: number;
  name: string;
  email: string;
  roles: Role[];
  teamId?: number;
  visitTeamIds?: number[];
  mustChangePassword: boolean;
  canRegisterVisits: boolean;
  canViewReports: boolean;
  canAccessFinance: boolean;
  canAccessChildren: boolean;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
  user: UserPrincipal;
}

export interface PageResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface Visit {
  id?: number;
  editionId?: number;
  personName: string;
  phone?: string;
  street?: string;
  number?: string;
  neighborhood?: string;
  city: string;
  manualAddress?: string;
  latitude?: number;
  longitude?: number;
  wantsVisits: boolean;
  personAge?: number;
  householdSize?: number;
  referencePoint?: string;
  prayerRequest?: string;
  nextVisitAt?: string;
  notes?: string;
  hasPhoto?: boolean;
  photoData?: string;
  photoUrl?: string;
  photoContentType?: string;
  photoFileName?: string;
  streetViewUrl?: string;
  clientReference?: string;
  responsibleUserId?: number;
  responsibleUserName?: string;
  teamId?: number;
  teamName?: string;
  createdAt?: string;
  createdBy?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface CountItem {
  label: string;
  total: number;
}

export interface TeamReportItem {
  teamId: number;
  teamName: string;
  totalVisits: number;
  wantsVisitsYes: number;
  wantsVisitsNo: number;
}

export interface Dashboard {
  totalVisits: number;
  wantsVisitsYes: number;
  wantsVisitsNo: number;
  byProjectist: CountItem[];
  byTeam: CountItem[];
  byNeighborhood: CountItem[];
  byPeriod: CountItem[];
  teamReports: TeamReportItem[];
}

export interface AppUser {
  id?: number;
  name: string;
  email: string;
  password?: string;
  roles: Role[];
  teamId?: number;
  teamName?: string;
  additionalTeamIds?: number[];
  additionalTeamNames?: string[];
  active: boolean;
  mustChangePassword?: boolean;
  canRegisterVisits: boolean;
  canViewReports: boolean;
  canAccessFinance: boolean;
  canAccessChildren: boolean;
}

export type TeamType = 'EVANGELISM' | 'SUPPORT' | 'SOCIAL_ACTION' | 'CHILDREN' | 'KITCHEN' | 'MUSIC' | 'INTERCESSION' | 'MEDIA' | 'SECRETARIAT' | 'FINANCE' | 'OTHER';

export interface Team {
  id?: number;
  name: string;
  leaderId?: number;
  leaderName?: string;
  teamType: TeamType;
  canRegisterVisits: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  email: string;
  roles: Role[];
  leader: boolean;
}

export interface TeamDetail {
  team: Team;
  members: TeamMember[];
}

export interface Territory {
  id?: number;
  editionId?: number;
  name: string;
  teamId: number;
  teamName?: string;
  color: string;
  polygonGeoJson: string;
  active: boolean;
  enforceForProjectists: boolean;
  generated?: boolean;
  distributionVersion?: string;
  publishedAt?: string;
  houseCount?: number;
  locatedHouseCount?: number;
  coverageStatus?: 'COMPLETA' | 'PARCIAL' | 'SEM_CASAS';
}

export interface TerritoryDistributionHouse {
  visitId: number;
  personName: string;
  street?: string;
  number?: string;
  neighborhood?: string;
  latitude?: number;
  longitude?: number;
  teamId: number;
}

export interface TerritoryDistributionArea {
  teamId: number;
  teamName: string;
  color: string;
  polygonGeoJson: string;
  houseCount: number;
  locatedHouseCount: number;
  coverageStatus: 'COMPLETA' | 'PARCIAL' | 'SEM_COORDENADAS';
  houses: TerritoryDistributionHouse[];
}

export interface TerritoryDistributionPlan {
  draftId: number;
  version: string;
  generatedAt: string;
  requestedTeamCount: number;
  totalHouses: number;
  locatedHouses: number;
  unlocatedHouses: number;
  minimumHouses: number;
  maximumHouses: number;
  imbalanced: boolean;
  areas: TerritoryDistributionArea[];
}

export interface TerritoryDistributionRequest {
  teamIds: number[];
  visitAssignments?: Record<number, number>;
}

export interface DuplicateVisitGroup {
  reason: string;
  visits: Visit[];
}

export interface AuditLog {
  id: number;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId?: number;
  beforeData?: string;
  afterData?: string;
  createdAt: string;
}

export interface UserTeamHistory {
  id: number;
  oldTeamId?: number;
  oldTeamName?: string;
  newTeamId?: number;
  newTeamName?: string;
  changedByEmail?: string;
  changedAt: string;
}

export interface UserSummaryItem {
  label: string;
  total: number;
}

export interface UserSummary {
  byRole: UserSummaryItem[];
  byPrimaryTeamType: UserSummaryItem[];
  byAccess: UserSummaryItem[];
}

export type SocialServiceType = 'MEDICAL' | 'DENTAL' | 'HAIRCUT' | 'MANICURE' | 'SPEECH_THERAPY' | 'NUTRITION' | 'FOOD_BASKET' | 'OTHER';

export interface SocialAssistanceRecord {
  id?: number;
  assistedPersonName: string;
  phone?: string;
  age?: number;
  neighborhood?: string;
  city: string;
  serviceType: SocialServiceType;
  serviceTypeLabel?: string;
  quantity: number;
  notes?: string;
  responsibleUserId?: number;
  responsibleUserName?: string;
  teamId?: number;
  teamName?: string;
  createdAt?: string;
}

export interface SocialAssistanceSummary {
  totalPeople: number;
  totalRecords: number;
  byServiceType: CountItem[];
  byTeam: CountItem[];
  byResponsible: CountItem[];
  byNeighborhood: CountItem[];
  byPeriod: CountItem[];
}

export type FinancialTransactionType = 'INCOME' | 'EXPENSE';

export interface FinancialTransaction {
  id?: number;
  type: FinancialTransactionType;
  typeLabel?: string;
  category: string;
  description: string;
  amount: number;
  paymentMethod?: string;
  transactionDate: string;
  notes?: string;
  responsibleUserId?: number;
  responsibleUserName?: string;
  createdAt?: string;
}

export interface FinanceSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  totalTransactions: number;
  byCategory: Array<{ label: string; total: number }>;
  byPaymentMethod: Array<{ label: string; total: number }>;
  byPeriod: Array<{ label: string; total: number }>;
}

export interface ChildRecord {
  id?: number;
  childName: string;
  guardianName?: string;
  guardianPhone?: string;
  age?: number;
  gender?: 'MALE' | 'FEMALE';
  neighborhood?: string;
  city: string;
  activityName?: string;
  notes?: string;
  responsibleUserId?: number;
  responsibleUserName?: string;
  createdAt?: string;
  photoUrl?: string;
  photoFileName?: string;
}

export interface ChildrenSummary {
  totalChildren: number;
  totalRecords: number;
  boys: number;
  girls: number;
  averageAge: number;
  distinctGuardians: number;
  distinctNeighborhoods: number;
  byActivity: CountItem[];
  byResponsible: CountItem[];
  byNeighborhood: CountItem[];
  byPeriod: CountItem[];
}

export type ApologeticsContentStatus = 'DRAFT' | 'THEOLOGICAL_REVIEW' | 'APPROVED' | 'PUBLISHED';

export interface ApologeticsCategory {
  id: number;
  slug: string;
  name: string;
  description?: string;
  displayOrder: number;
  objectionCount: number;
}

export interface ScripturePassage {
  id?: number;
  book: string;
  chapter: string;
  verses: string;
  translation: string;
  translationLicense: string;
  text: string;
  explanation: string;
  displayOrder?: number;
}

export interface ApologeticsObjectionSummary {
  id: number;
  slug: string;
  categoryId: number;
  categoryName: string;
  question: string;
  quickAnswer: string;
  status: ApologeticsContentStatus;
  favorite: boolean;
  relevance: number;
}

export interface RelatedObjection {
  id: number;
  slug: string;
  question: string;
  categoryName: string;
}

export interface ApologeticsObjection extends ApologeticsObjectionSummary {
  questionVariations: string[];
  keywords: string[];
  fullAnswer: string;
  scriptures: ScripturePassage[];
  practicalExample?: string;
  suggestedDialogue?: string;
  continuationQuestion?: string;
  relatedObjectionIds?: number[];
  relatedObjections: RelatedObjection[];
  pastoralGuidance?: string;
  doctrinalReferences: string[];
  createdAt: string;
  updatedAt: string;
  updatedBy?: string;
}

export interface ApologeticsObjectionRequest {
  slug?: string;
  categoryId: number;
  question: string;
  questionVariations: string[];
  keywords: string[];
  quickAnswer: string;
  fullAnswer: string;
  scriptures: ScripturePassage[];
  practicalExample?: string;
  suggestedDialogue?: string;
  continuationQuestion?: string;
  relatedObjectionIds: number[];
  pastoralGuidance?: string;
  doctrinalReferences: string[];
  status: ApologeticsContentStatus;
}
