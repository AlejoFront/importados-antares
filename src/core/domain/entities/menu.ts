import { Category } from './category'

export interface MenuGroup {
    id: string;
    name: "private" | "public";
    options: Category[];
}