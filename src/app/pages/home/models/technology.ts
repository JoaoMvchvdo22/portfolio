import { SimpleIcon } from "simple-icons";

export type TechnologyCategory =
  | 'Front-end'
  | 'Back-end'
  | 'Language'
  | 'Tool';

export interface Technology {
  name: string;
  category: TechnologyCategory;
  icon?: SimpleIcon;
  iconPath?: string;
}

export interface TechnologyCategoryOption {
  value: TechnologyCategory | 'All';
  label: string;
}