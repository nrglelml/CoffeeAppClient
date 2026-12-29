export interface SocialMedia {
  id: number;
  name: string;
  url: string;
  icon: string;
}

export type CreateSocialMedia = Omit<SocialMedia, 'id'>;
