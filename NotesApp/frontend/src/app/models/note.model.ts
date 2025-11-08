export type Priority = 'Low' | 'Medium' | 'High';
export interface Note {
  id?: number;
  title: string;
  content: string;
  priority: Priority;
  createdAt?: string;
  updatedAt?: string | null;
}
