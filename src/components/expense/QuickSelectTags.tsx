import { ShoppingCart, Plane, Check, Coffee, Zap, Film, Briefcase, Gift, Wallet, PiggyBank, Building2, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickTag {
  id: string;
  icon: React.ReactNode;
  label: string;
}

interface QuickSelectTagsProps {
  selectedTag: string | null;
  onTagSelect: (tagId: string) => void;
  type: "expenses" | "income";
}

const expenseTags: QuickTag[] = [
  { id: "groceries", icon: <ShoppingCart className="h-4 w-4" />, label: "Groceries" },
  { id: "travel", icon: <Plane className="h-4 w-4" />, label: "Travel" },
  { id: "food", icon: <Coffee className="h-4 w-4" />, label: "Food" },
  { id: "bills", icon: <Zap className="h-4 w-4" />, label: "Bills" },
  { id: "entertainment", icon: <Film className="h-4 w-4" />, label: "Entertainment" },
];

const incomeTags: QuickTag[] = [
  { id: "salary", icon: <Briefcase className="h-4 w-4" />, label: "Salary" },
  { id: "freelance", icon: <Laptop className="h-4 w-4" />, label: "Freelance" },
  { id: "bonus", icon: <Gift className="h-4 w-4" />, label: "Bonus" },
  { id: "investment", icon: <PiggyBank className="h-4 w-4" />, label: "Investment" },
  { id: "rental", icon: <Building2 className="h-4 w-4" />, label: "Rental" },
];

const QuickSelectTags = ({ selectedTag, onTagSelect, type }: QuickSelectTagsProps) => {
  const tags = type === "income" ? incomeTags : expenseTags;
  const isIncome = type === "income";

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground">Quick Select</h3>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tags.map((tag) => {
          const isSelected = selectedTag === tag.id;
          return (
            <button
              key={tag.id}
              onClick={() => onTagSelect(tag.id)}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all whitespace-nowrap",
                isSelected
                  ? isIncome
                    ? "bg-green-100 text-green-700 ring-2 ring-green-500"
                    : "bg-red-100 text-red-700 ring-2 ring-red-500"
                  : "bg-card text-foreground shadow-card hover:shadow-md"
              )}
            >
              {isSelected ? <Check className="h-4 w-4" /> : tag.icon}
              {tag.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickSelectTags;
