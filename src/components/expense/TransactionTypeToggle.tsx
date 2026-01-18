import { cn } from "@/lib/utils";

interface TransactionTypeToggleProps {
  activeType: "expenses" | "income";
  onTypeChange: (type: "expenses" | "income") => void;
}

const TransactionTypeToggle = ({ activeType, onTypeChange }: TransactionTypeToggleProps) => {
  return (
    <div className="flex rounded-full bg-muted p-1">
      <button
        onClick={() => onTypeChange("expenses")}
        className={cn(
          "flex-1 rounded-full px-6 py-2.5 text-sm font-medium transition-all",
          activeType === "expenses"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Expenses
      </button>
      <button
        onClick={() => onTypeChange("income")}
        className={cn(
          "flex-1 rounded-full px-6 py-2.5 text-sm font-medium transition-all",
          activeType === "income"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Income
      </button>
    </div>
  );
};

export default TransactionTypeToggle;
