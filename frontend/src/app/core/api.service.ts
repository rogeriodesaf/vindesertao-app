import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ApologeticsCategory, ApologeticsContentStatus, ApologeticsObjection, ApologeticsObjectionRequest, ApologeticsObjectionSummary, AppUser, AuditLog, ChildRecord, ChildrenSummary, Dashboard, DuplicateVisitGroup, Edition, FinanceSummary, FinancialTransaction, LoginResponse, PageResponse, PublicEdition, SocialAssistanceRecord, SocialAssistanceSummary, Team, TeamDetail, Territory, TerritoryDistributionPlan, TerritoryDistributionRequest, UserSummary, UserTeamHistory, Visit } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  visits(params: Record<string, string | number | boolean | undefined>) {
    return this.http.get<PageResponse<Visit>>(`${environment.apiBaseUrl}/visits`, { params: this.params(params) });
  }

  visit(id: number) {
    return this.http.get<Visit>(`${environment.apiBaseUrl}/visits/${id}`);
  }

  createVisit(visit: Visit) {
    return this.http.post<Visit>(`${environment.apiBaseUrl}/visits`, visit);
  }

  updateVisit(id: number, visit: Visit) {
    return this.http.put<Visit>(`${environment.apiBaseUrl}/visits/${id}`, visit);
  }

  deleteVisit(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/visits/${id}`);
  }

  dashboard(params: Record<string, string | undefined>) {
    return this.http.get<Dashboard>(`${environment.apiBaseUrl}/analytics/dashboard`, { params: this.params(params) });
  }

  editions() { return this.http.get<Edition[]>(`${environment.apiBaseUrl}/editions`); }
  activeEdition() { return this.http.get<Edition>(`${environment.apiBaseUrl}/editions/active`); }
  publicActiveEdition() { return this.http.get<PublicEdition | null>(`${environment.apiBaseUrl}/editions/public-active`); }
  createEdition(edition: Omit<Edition, 'id' | 'status' | 'createdAt'>) { return this.http.post<Edition>(`${environment.apiBaseUrl}/editions`, edition); }
  setEditionStatus(id: number, status: Edition['status']) { return this.http.put<Edition>(`${environment.apiBaseUrl}/editions/${id}/status/${status}`, {}); }
  grantEditionAccess(id: number, userId: number, teamId?: number) { return this.http.post(`${environment.apiBaseUrl}/editions/${id}/access`, { userId, teamId }); }
  editionTeams(id: number) { return this.http.get<Team[]>(`${environment.apiBaseUrl}/editions/${id}/teams`); }

  exportVisits(params: Record<string, string | number | boolean | undefined> = {}) {
    return this.http.get(`${environment.apiBaseUrl}/visits/export.xlsx`, {
      params: this.params(params),
      responseType: 'blob'
    });
  }

  changePassword(currentPassword: string, newPassword: string) {
    return this.http.post<LoginResponse>(`${environment.apiBaseUrl}/auth/change-password`, { currentPassword, newPassword });
  }

  users(params: Record<string, string | number | boolean | undefined>) {
    return this.http.get<PageResponse<AppUser>>(`${environment.apiBaseUrl}/users`, { params: this.params(params) });
  }

  userSummary() {
    return this.http.get<UserSummary>(`${environment.apiBaseUrl}/users/summary`);
  }

  createUser(user: AppUser) {
    return this.http.post<AppUser>(`${environment.apiBaseUrl}/users`, user);
  }

  updateUser(user: AppUser) {
    const payload = { ...user };
    if (!payload.password?.trim()) {
      delete payload.password;
    }
    return this.http.put<AppUser>(`${environment.apiBaseUrl}/users/${user.id}`, payload);
  }

  deleteUser(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/users/${id}`);
  }

  userTeamHistory(userId: number) {
    return this.http.get<UserTeamHistory[]>(`${environment.apiBaseUrl}/users/${userId}/team-history`);
  }

  teams() {
    return this.http.get<Team[]>(`${environment.apiBaseUrl}/teams`);
  }

  myTeam() {
    return this.http.get<TeamDetail>(`${environment.apiBaseUrl}/teams/mine`);
  }

  createTeam(team: Team) {
    return this.http.post<Team>(`${environment.apiBaseUrl}/teams`, team);
  }

  updateTeam(team: Team) {
    return this.http.put<Team>(`${environment.apiBaseUrl}/teams/${team.id}`, team);
  }

  deleteTeam(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/teams/${id}`);
  }

  territories() {
    return this.http.get<Territory[]>(`${environment.apiBaseUrl}/territories`);
  }

  createTerritory(territory: Territory) {
    return this.http.post<Territory>(`${environment.apiBaseUrl}/territories`, territory);
  }

  updateTerritory(territory: Territory) {
    return this.http.put<Territory>(`${environment.apiBaseUrl}/territories/${territory.id}`, territory);
  }

  deleteTerritory(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/territories/${id}`);
  }

  territoryDistributionDraft() {
    return this.http.get<TerritoryDistributionPlan | null>(`${environment.apiBaseUrl}/territories/distribution/draft`);
  }

  generateTerritoryDistribution(request: TerritoryDistributionRequest) {
    return this.http.post<TerritoryDistributionPlan>(`${environment.apiBaseUrl}/territories/distribution/draft`, request);
  }

  discardTerritoryDistribution() {
    return this.http.delete<void>(`${environment.apiBaseUrl}/territories/distribution/draft`);
  }

  publishTerritoryDistribution() {
    return this.http.post<Territory[]>(`${environment.apiBaseUrl}/territories/distribution/publish`, {});
  }

  duplicateVisits() {
    return this.http.get<DuplicateVisitGroup[]>(`${environment.apiBaseUrl}/visits/duplicates`);
  }

  mergeVisits(targetId: number, duplicateIds: number[]) {
    return this.http.post<Visit>(`${environment.apiBaseUrl}/visits/duplicates/merge`, { targetId, duplicateIds });
  }

  auditLogs(params: Record<string, string | number | undefined>) {
    return this.http.get<PageResponse<AuditLog>>(`${environment.apiBaseUrl}/audit`, { params: this.params(params) });
  }

  socialAssistance(params: Record<string, string | number | undefined>) {
    return this.http.get<PageResponse<SocialAssistanceRecord>>(`${environment.apiBaseUrl}/social-assistance`, { params: this.params(params) });
  }

  socialAssistanceSummary(params: Record<string, string | number | undefined>) {
    return this.http.get<SocialAssistanceSummary>(`${environment.apiBaseUrl}/social-assistance/summary`, { params: this.params(params) });
  }

  socialAssistanceTeams() {
    return this.http.get<Team[]>(`${environment.apiBaseUrl}/social-assistance/teams`);
  }

  createSocialAssistance(record: SocialAssistanceRecord) {
    return this.http.post<SocialAssistanceRecord>(`${environment.apiBaseUrl}/social-assistance`, record);
  }

  updateSocialAssistance(record: SocialAssistanceRecord) {
    return this.http.put<SocialAssistanceRecord>(`${environment.apiBaseUrl}/social-assistance/${record.id}`, record);
  }

  deleteSocialAssistance(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/social-assistance/${id}`);
  }

  exportSocialAssistance(params: Record<string, string | number | undefined> = {}) {
    return this.http.get(`${environment.apiBaseUrl}/social-assistance/export.xlsx`, {
      params: this.params(params),
      responseType: 'blob'
    });
  }

  financialTransactions(params: Record<string, string | number | undefined>) {
    return this.http.get<PageResponse<FinancialTransaction>>(`${environment.apiBaseUrl}/finance`, { params: this.params(params) });
  }

  financeSummary(params: Record<string, string | number | undefined>) {
    return this.http.get<FinanceSummary>(`${environment.apiBaseUrl}/finance/summary`, { params: this.params(params) });
  }

  createFinancialTransaction(transaction: FinancialTransaction) {
    return this.http.post<FinancialTransaction>(`${environment.apiBaseUrl}/finance`, transaction);
  }

  updateFinancialTransaction(transaction: FinancialTransaction) {
    return this.http.put<FinancialTransaction>(`${environment.apiBaseUrl}/finance/${transaction.id}`, transaction);
  }

  exportFinance(params: Record<string, string | number | undefined> = {}) {
    return this.http.get(`${environment.apiBaseUrl}/finance/export.xlsx`, {
      params: this.params(params),
      responseType: 'blob'
    });
  }

  children(params: Record<string, string | number | undefined>) {
    return this.http.get<PageResponse<ChildRecord>>(`${environment.apiBaseUrl}/children`, { params: this.params(params) });
  }

  childrenSummary(params: Record<string, string | number | undefined>) {
    return this.http.get<ChildrenSummary>(`${environment.apiBaseUrl}/children/summary`, { params: this.params(params) });
  }

  createChild(record: ChildRecord) {
    return this.http.post<ChildRecord>(`${environment.apiBaseUrl}/children`, record);
  }

  updateChild(record: ChildRecord) {
    return this.http.put<ChildRecord>(`${environment.apiBaseUrl}/children/${record.id}`, record);
  }

  deleteChild(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/children/${id}`);
  }

  exportChildren(params: Record<string, string | number | undefined> = {}) {
    return this.http.get(`${environment.apiBaseUrl}/children/export.xlsx`, {
      params: this.params(params),
      responseType: 'blob'
    });
  }

  apologeticsCategories() {
    return this.http.get<ApologeticsCategory[]>(`${environment.apiBaseUrl}/apologetics/categories`);
  }

  createApologeticsCategory(request: { name: string; description?: string; displayOrder?: number }) {
    return this.http.post<ApologeticsCategory>(`${environment.apiBaseUrl}/apologetics/admin/categories`, request);
  }

  apologeticsObjections(params: { q?: string; categoryId?: number; status?: ApologeticsContentStatus; favorites?: boolean }) {
    return this.http.get<ApologeticsObjectionSummary[]>(`${environment.apiBaseUrl}/apologetics/objections`, { params: this.params(params) });
  }

  apologeticsObjection(slug: string) {
    return this.http.get<ApologeticsObjection>(`${environment.apiBaseUrl}/apologetics/objections/${encodeURIComponent(slug)}`);
  }

  apologeticsHistory() {
    return this.http.get<ApologeticsObjectionSummary[]>(`${environment.apiBaseUrl}/apologetics/history`);
  }

  toggleApologeticsFavorite(id: number) {
    return this.http.post<{ favorite: boolean }>(`${environment.apiBaseUrl}/apologetics/favorites/${id}`, {});
  }

  createApologeticsObjection(request: ApologeticsObjectionRequest) {
    return this.http.post<ApologeticsObjection>(`${environment.apiBaseUrl}/apologetics/admin/objections`, request);
  }

  updateApologeticsObjection(id: number, request: ApologeticsObjectionRequest) {
    return this.http.put<ApologeticsObjection>(`${environment.apiBaseUrl}/apologetics/admin/objections/${id}`, request);
  }

  deleteApologeticsObjection(id: number) {
    return this.http.delete<void>(`${environment.apiBaseUrl}/apologetics/admin/objections/${id}`);
  }

  importApologeticsContent(objections: ApologeticsObjectionRequest[]) {
    return this.http.post<{ created: number; updated: number; warnings: string[] }>(`${environment.apiBaseUrl}/apologetics/admin/import`, { objections });
  }

  exportApologeticsContent() {
    return this.http.get(`${environment.apiBaseUrl}/apologetics/admin/export`, { responseType: 'blob' });
  }

  exportVisitsUrl(params: Record<string, string | number | boolean | undefined> = {}): string {
    const query = this.params(params).toString();
    return `${environment.apiBaseUrl}/visits/export.xlsx${query ? `?${query}` : ''}`;
  }

  private params(input: Record<string, string | number | boolean | undefined>): HttpParams {
    let params = new HttpParams();
    Object.entries(input).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    });
    return params;
  }
}
