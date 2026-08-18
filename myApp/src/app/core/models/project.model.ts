export interface Project {
  _id?: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  categoryName: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  imageUrl?: string;
  featured?: boolean;
  order?: number;
}
