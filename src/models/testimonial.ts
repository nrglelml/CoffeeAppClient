  export interface Testimonial{
  id: number;
  clientName: string;
  profession?: string;
  comment: string;
  imageUrl: string;

}

export type CreateTestimonial = Omit<Testimonial, 'id' >;
