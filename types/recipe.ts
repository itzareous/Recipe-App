export interface Recipe {
  id: string;
  title: string;
  image: string;
  cookingTime: number; // in minutes
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  isSaved: boolean;
}

export type FilterType = 'All' | 'Easy' | 'Medium' | 'Hard' | 'Italian' | 'Asian' | 'Mexican' | 'American';
