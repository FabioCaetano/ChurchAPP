// ==========================================
// AUTH
// ==========================================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  lastLogin?: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  email?: string;
  plan: string;
  isActive: boolean;
}

export interface Membership {
  id: string;
  userId: string;
  tenantId: string;
  role: 'admin' | 'leader' | 'member';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  user: User;
  tenant: Tenant;
  role: string;
  accessToken: string;
  refreshToken: string;
}

// ==========================================
// PEOPLE
// ==========================================

export interface Person {
  id: string;
  tenantId: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  address?: Record<string, any>;
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  status: 'visitor' | 'attender' | 'member' | 'inactive';
  type: 'person' | 'child';
  avatarUrl?: string;
  customFields?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  tags?: PersonTag[];
}

export interface PersonTag {
  id: string;
  personId: string;
  tagId: string;
  tag: Tag;
}

export interface Tag {
  id: string;
  tenantId: string;
  name: string;
  color: string;
}

export interface Note {
  id: string;
  tenantId: string;
  personId: string;
  authorId: string;
  type: 'pastoral' | 'general' | 'counseling';
  title?: string;
  content: string;
  isPrivate: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  id: string;
  tenantId: string;
  personId: string;
  type: string;
  payload?: Record<string, any>;
  createdAt: string;
}

// ==========================================
// GROUPS
// ==========================================

export interface Group {
  id: string;
  tenantId: string;
  leaderId?: string;
  name: string;
  description?: string;
  type: 'cell' | 'class' | 'ministry' | 'committee';
  meetingDay?: string;
  meetingTime?: string;
  meetingAddress?: Record<string, any>;
  capacity?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  members?: GroupMember[];
  _count?: { members: number };
}

export interface GroupMember {
  id: string;
  groupId: string;
  personId: string;
  role: 'leader' | 'co_leader' | 'member' | 'guest';
  joinedAt: string;
  leftAt?: string;
  person: Pick<Person, 'id' | 'firstName' | 'lastName' | 'email' | 'phone' | 'status'>;
}

// ==========================================
// SERVICES
// ==========================================

export interface Service {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface ServicePlan {
  id: string;
  tenantId: string;
  serviceId: string;
  date: string;
  notes?: string;
  status: 'draft' | 'scheduled' | 'published' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  service?: Service;
  assignments?: VolunteerAssignment[];
  _count?: { assignments: number };
}

export interface VolunteerAssignment {
  id: string;
  tenantId: string;
  servicePlanId: string;
  personId: string;
  role: string;
  status: 'assigned' | 'confirmed' | 'declined' | 'completed' | 'no_show';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  person: Pick<Person, 'id' | 'firstName' | 'lastName' | 'email' | 'phone'>;
}

// ==========================================
// API RESPONSES
// ==========================================

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
