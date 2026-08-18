export interface AboutCard {
  _id?: string;
  id?: number;
  title: string;
  description: string;
  icon: string;
}

export interface Profile {
  _id?: string;
  name: string;
  status?: string;
  statusBadge: string;
  professionalTitles: string[];
  shortSummary: string;
  profileImage: string;
  image: string;
  aboutSubHeading: string;
  aboutMainHeading: string;
  aboutSectionIntro: string;
  aboutCards: AboutCard[];
  contactSubHeading: string;
  contactMainHeading: string;
  contactSectionIntro: string;
  contactInfoTitle: string;
  contactInfoDesc: string;
  contactEmail: string;
  contactPhone: string;
  contactLocation: string;
}
