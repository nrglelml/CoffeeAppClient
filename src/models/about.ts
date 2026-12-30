export interface About {
  id: number;
  title: string;
  storyTitle: string;
  storySubTitle: string;
  storyText: string;
  visionTitle: string;
  visionText: string;
  feature1: string;
  feature2: string;
  feature3: string;
  imageUrl: string;
}

export type CreateAbout = Omit<About, 'id'>;
