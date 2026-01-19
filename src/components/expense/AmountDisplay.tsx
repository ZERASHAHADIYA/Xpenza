import { cn } from "@/lib/utils";

interface AmountDisplayProps {
  amount: string;
  type: "expenses" | "income";
}

const AmountDisplay = ({ amount, type }: AmountDisplayProps) => {
  const isIncome = type === "income";
  
  return (
    <div className={cn(
      "py-8 text-center rounded-3xl transition-all",
      isIncome ? "bg-green-50" : "bg-red-50"
    )}>
      <div className="flex items-center justify-center gap-1">
        <span className={cn(
          "text-2xl font-bold",
          isIncome ? "text-green-600" : "text-red-500"
        )}>
          {isIncome ? "+" : "-"}
        </span>
        <p className={cn(
          "text-4xl font-bold",
          isIncome ? "text-green-600" : "text-red-500"
        )}>
          ₹{amount || "0"}
        </p>
      </div>
      <p className={cn(
        "mt-2 text-sm font-medium",
        isIncome ? "text-green-500/70" : "text-red-400/70"
      )}>
        {isIncome ? "Enter Income Amount" : "Enter Expense Amount"}
      </p>
    </div>
  );
};

export default AmountDisplay;
