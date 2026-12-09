export interface IProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
}

export interface IFilter {
  search?: string;
  category?: string;
}
