export interface Movie {
  id: number;
  title: string;
  year: number;
  price: number;
  genreId: number;
}

export interface Genre {
  id: number;
  name: string;
}
