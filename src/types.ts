export type Language = 'ka' | 'en';

export interface Publication {
  year: number;
  title: string;
  doi: string;
}

export interface ContactInfo {
  email: string;
  facebook: string;
  linkedin: string;
}
