export interface ContactInfo {
  id: number;
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
  followText: string;
  newsletterText: string;
}

export type CreateContactInfo = Omit<ContactInfo, 'id'>;
