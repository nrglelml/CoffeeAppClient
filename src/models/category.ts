export interface Category{
  id:number;
  name:string;
}
export type CreateCategory = Omit<Category, 'id'>;
