export interface Banner{
  id: number;
  title: string;
  subTitle: string;
  imageUrl: string;
  bottomText: string;
}

export type CreateBanner = Omit<Banner, 'id' >;
