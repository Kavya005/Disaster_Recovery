export type UserRole = 'victim' | 'volunteer' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  location?: string;
  skills?: string[];
  availability?: string;
}

export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type DisasterType = 'Flood' | 'Earthquake' | 'Fire' | 'Cyclone' | 'Other';

export interface EmergencyRequest {
  id: string;
  victimId: string;
  victimName: string;
  disasterType: DisasterType;
  severityLevel: 'Minor' | 'Moderate' | 'Severe' | 'Catastrophic';
  location: string;
  affectedPeople: number;
  medicalNeeds: boolean;
  foodNeeds: boolean;
  waterNeeds: boolean;
  childrenInvolved: boolean;
  elderlyInvolved: boolean;
  additionalNotes?: string;
  status: 'Pending' | 'Assigned' | 'In Progress' | 'Completed';
  priority: PriorityLevel;
  priorityReasoning?: string;
  createdAt: string;
  imageUrl?: string;
}

export interface ResourceRecommendation {
  resource: string;
  quantity: number;
  unit: string;
}

export interface Assignment {
  id: string;
  requestId: string;
  volunteerId: string;
  status: 'Assigned' | 'In Progress' | 'Completed';
  assignedAt: string;
  completedAt?: string;
}
