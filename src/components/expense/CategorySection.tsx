import { ShoppingCart, Car, Home, Utensils, Zap, Film, Heart, Briefcase, Gift, Wallet, PiggyBank, Building2, Laptop, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategorySectionProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string) => void;
  type: "expenses" | "income";
}

const expenseTextTags = ["Shopping", "Food", "Bills"];
const incomeTextTags = ["Salary", "Business", "Investment"];

const expenseCategories = [
  { id: "shopping", icon: <ShoppingCart className="h-5 w-5" />, label: "Shopping" },
  { id: "food", icon: <Utensils className="h-5 w-5" />, label: "Food" },
  { id: "transport", icon: <Car className="h-5 w-5" />, label: "Transport" },
  { id: "home", icon: <Home className="h-5 w-5" />, label: "Home" },
  { id: "bills", icon: <Zap className="h-5 w-5" />, label: "Bills" },
  { id: "entertainment", icon: <Film className="h-5 w-5" />, label: "Entertainment" },
  { id: "health", icon: <Heart className="h-5 w-5" />, label: "Health" },
  { id: "other", icon: <Wallet className="h-5 w-5" />, label: "Other" },
];

const incomeCategories = [
  { id: "salary", icon: <Briefcase className="h-5 w-5" />, label: "Salary" },
  { id: "freelance", icon: <Laptop className="h-5 w-5" />, label: "Freelance" },
  { id: "business", icon: <Building2 className="h-5 w-5" />, label: "Business" },
  { id: "investment", icon: <TrendingUp className="h-5 w-5" />, label: "Investment" },
  { id: "rental", icon: <Home className="h-5 w-5" />, label: "Rental" },
  { id: "bonus", icon: <Gift className="h-5 w-5" />, label: "Bonus" },
  { id: "savings", icon: <PiggyBank className="h-5 w-5" />, label: "Savings" },
  { id: "other", icon: <Wallet className="h-5 w-5" />, label: "Other" },
];

const CategorySection = ({ selectedCategory, onCategorySelect, type }: CategorySectionProps) => {
  const isIncome = type === "income";
  const textTags = isIncome ? incomeTextTags : expenseTextTags;
  const iconCategories = isIncome ? incomeCategories : expenseCategories;

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground">Category</h3>
      
      {/* Text Tags */}
      <div className="flex gap-2">
        {textTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onCategorySelect(tag.toLowerCase())}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-medium transition-all",
              selectedCategory === tag.toLowerCase()
                ? isIncome
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Icon Grid */}
      <div className="grid grid-cols-4 gap-3">
        {iconCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className={cn(
              "flex flex-col h-16 w-full items-center justify-center gap-1 rounded-2xl transition-all active:scale-95",
              selectedCategory === category.id
                ? isIncome
                  ? "bg-green-500 text-white shadow-lg"
                  : "bg-red-500 text-white shadow-lg"
                : "bg-card text-muted-foreground shadow-card hover:shadow-md"
            )}
          >
            {category.icon}
            <span className="text-[10px] font-medium">{category.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
