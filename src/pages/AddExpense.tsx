import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import TransactionTypeToggle from "@/components/expense/TransactionTypeToggle";
import AmountDisplay from "@/components/expense/AmountDisplay";
import QuickSelectTags from "@/components/expense/QuickSelectTags";
import CategorySection from "@/components/expense/CategorySection";
import NumericKeypad from "@/components/expense/NumericKeypad";
import { cn } from "@/lib/utils";

const AddExpense = () => {
  const navigate = useNavigate();
  const [transactionType, setTransactionType] = useState<"expenses" | "income">("expenses");
  const [amount, setAmount] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Reset selections when type changes
  useEffect(() => {
    setSelectedTag(null);
    setSelectedCategory(null);
  }, [transactionType]);

  const handleKeyPress = (key: string) => {
    if (key === "." && amount.includes(".")) return;
    if (amount.length >= 10) return;
    setAmount((prev) => prev + key);
  };

  const handleBackspace = () => {
    setAmount((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setAmount("");
  };

  const handleSubmit = () => {
    if (!amount || parseFloat(amount) === 0) {
      toast.error("Please enter an amount");
      return;
    }
    if (!selectedCategory) {
      toast.error("Please select a category");
      return;
    }

    const data = {
      type: transactionType,
      amount: parseFloat(amount),
      tag: selectedTag,
      category: selectedCategory,
    };

    console.log("Transaction added:", data);
    
    if (transactionType === "income") {
      toast.success(`Income of ₹${parseFloat(amount).toLocaleString('en-IN')} added!`);
    } else {
      toast.success(`Expense of ₹${parseFloat(amount).toLocaleString('en-IN')} added!`);
    }

    // Reset form
    setAmount("");
    setSelectedTag(null);
    setSelectedCategory(null);
  };

  const isIncome = transactionType === "income";
  const buttonLabel = isIncome ? "Add Income" : "Add Expense";
  const headerTitle = isIncome ? "Add Income" : "Add Expense";

  return (
    <MobileLayout>
      <div className="flex flex-col animate-fade-in">
        <Header title={headerTitle} />

        <div className="flex flex-1 flex-col gap-5 px-4">
          <TransactionTypeToggle
            activeType={transactionType}
            onTypeChange={setTransactionType}
          />

          <AmountDisplay amount={amount} type={transactionType} />

          <QuickSelectTags
            selectedTag={selectedTag}
            onTagSelect={setSelectedTag}
            type={transactionType}
          />

          <CategorySection
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
            type={transactionType}
          />

          <div className="mt-2">
            <NumericKeypad
              onKeyPress={handleKeyPress}
              onBackspace={handleBackspace}
              onClear={handleClear}
              type={transactionType}
            />
          </div>

          <div className="mt-4 pb-4">
            <button
              onClick={handleSubmit}
              className={cn(
                "w-full rounded-full py-4 text-base font-semibold text-white shadow-lg transition-all active:scale-[0.98]",
                isIncome
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              )}
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default AddExpense;
