export enum Section {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  TEAM = 'TEAM',
  ROBOT = 'ROBOT',
  OUTREACH = 'OUTREACH',
  CONTACT = 'CONTACT'
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  logoUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}