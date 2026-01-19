import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

interface TransactionTypeToggleProps {
  activeType: "expenses" | "income";
  onTypeChange: (type: "expenses" | "income") => void;
}

const TransactionTypeToggle = ({ activeType, onTypeChange }: TransactionTypeToggleProps) => {
  return (
    <div className="flex rounded-full bg-muted p-1.5">
      <button
        onClick={() => onTypeChange("expenses")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
          activeType === "expenses"
            ? "bg-red-500 text-white shadow-lg"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <TrendingDown className="h-4 w-4" />
        Expense
      </button>
      <button
        onClick={() => onTypeChange("income")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
          activeType === "income"
            ? "bg-green-500 text-white shadow-lg"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <TrendingUp className="h-4 w-4" />
        Income
      </button>
    </div>
  );
};

export default TransactionTypeToggle;
