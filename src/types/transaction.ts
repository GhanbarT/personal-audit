export type Category = "Health" | "Car" | "Food" | "Entertainment"

export interface Transaction {
  id: number
  amount: number
  title: string
  category: Category
  active: boolean
}

export const CATEGORIES: Category[] = ["Health", "Car", "Food", "Entertainment"]
