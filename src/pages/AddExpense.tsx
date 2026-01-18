import { useState } from "react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import TransactionTypeToggle from "@/components/expense/TransactionTypeToggle";
import AmountDisplay from "@/components/expense/AmountDisplay";
import QuickSelectTags from "@/components/expense/QuickSelectTags";
import CategorySection from "@/components/expense/CategorySection";
import NumericKeypad from "@/components/expense/NumericKeypad";
import PrimaryButton from "@/components/ui/primary-button";

const AddExpense = () => {
  const [transactionType, setTransactionType] = useState<"expenses" | "income">("expenses");
  const [amount, setAmount] = useState("185.5");
  const [selectedTag, setSelectedTag] = useState<string | null>("travel");
  const [selectedCategory, setSelectedCategory] = useState<string | null>("shopping");

  const handleKeyPress = (key: string) => {
    if (key === "." && amount.includes(".")) return;
    setAmount((prev) => prev + key);
  };

  const handleBackspace = () => {
    setAmount((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setAmount("");
  };

  const handleAddExpense = () => {
    console.log({
      type: transactionType,
      amount: parseFloat(amount),
      tag: selectedTag,
      category: selectedCategory,
    });
  };

  return (
    <MobileLayout>
      <div className="flex flex-col animate-fade-in">
        <Header title="Add Expense" />

        <div className="flex flex-1 flex-col gap-6 px-4">
          <TransactionTypeToggle
            activeType={transactionType}
            onTypeChange={setTransactionType}
          />

          <AmountDisplay amount={amount} />

          <QuickSelectTags
            selectedTag={selectedTag}
            onTagSelect={setSelectedTag}
          />

          <CategorySection
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />

          <div className="mt-2">
            <NumericKeypad
              onKeyPress={handleKeyPress}
              onBackspace={handleBackspace}
              onClear={handleClear}
            />
          </div>

          <div className="mt-4">
            <PrimaryButton onClick={handleAddExpense}>
              Add Expense
            </PrimaryButton>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default AddExpense;
