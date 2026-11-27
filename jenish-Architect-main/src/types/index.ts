export type ProjectCategory = 
  | 'All' 
  | 'Residential' 
  | 'Commercial' 
  | 'Interior' 
  | 'Institutional' 
  | 'Turnkey Construction';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  location: string;
  year: string;
  area: string;
  clientType: string;
  scope: string;
  status: 'Completed' | 'Under Construction' | 'Conceptual';
  heroImage: string;
  gallery: string[];
  overview: string;
  architecturalPhilosophy: string;
  structuralEngineering: string;
  sustainableFeatures: string[];
  specs: ProjectSpec[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  floorPlanNote?: string;
  isFeatured?: boolean;
}

export interface OngoingMilestone {
  title: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  completionDate?: string;
  description: string;
}

export interface OngoingProject {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  commenced: string;
  expectedHandover: string;
  progressPercentage: number;
  currentPhase: string;
  heroImage: string;
  siteEngineer: string;
  safetyRecord: string;
  recentUpdate: string;
  milestones: OngoingMilestone[];
  specs: ProjectSpec[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  technologies: string[];
  typicalTimeline: string;
  iconName: string;
  caseStudyRefId?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  designation: string;
  projectTitle: string;
  projectType: string;
  location: string;
  year: string;
  quote: string;
  highlight: string;
  satisfactionScore: number;
  isVerifiedClient: boolean; // clearly distinguish real clients from illustrative placeholders
  avatarInitials: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  budget: string;
  timeline: string;
  requirements: string;
}

export interface SubmissionResponse {
  success: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
}
