import { EmergencyRequest, User, Assignment } from "@/lib/types";

export const MOCK_USERS: User[] = [
  { id: 'u1', email: 'admin@reliefgrid.org', name: 'Commander Sarah', role: 'admin' },
  { id: 'u2', email: 'volunteer1@reliefgrid.org', name: 'John Rescuer', role: 'volunteer', location: '40.7128,-74.0060', skills: ['First Aid', 'Search & Rescue'], availability: 'Available Now' },
  { id: 'u3', email: 'victim1@gmail.com', name: 'Emily White', role: 'victim' },
];

export const MOCK_REQUESTS: EmergencyRequest[] = [
  {
    id: 'req1',
    victimId: 'u3',
    victimName: 'Emily White',
    disasterType: 'Flood',
    severityLevel: 'Severe',
    location: 'Zone A - Riverside',
    affectedPeople: 5,
    medicalNeeds: true,
    foodNeeds: true,
    waterNeeds: true,
    childrenInvolved: true,
    elderlyInvolved: false,
    status: 'Pending',
    priority: 'Critical',
    priorityReasoning: 'Immediate medical needs and children involved in a severe flood zone.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'req2',
    victimId: 'u4',
    victimName: 'Mark Stone',
    disasterType: 'Earthquake',
    severityLevel: 'Moderate',
    location: 'Zone B - Hilltop',
    affectedPeople: 2,
    medicalNeeds: false,
    foodNeeds: true,
    waterNeeds: false,
    childrenInvolved: false,
    elderlyInvolved: true,
    status: 'Pending',
    priority: 'High',
    priorityReasoning: 'Elderly involved in earthquake zone requiring supplies.',
    createdAt: new Date().toISOString(),
  }
];

export const MOCK_ASSIGNMENTS: Assignment[] = [];
