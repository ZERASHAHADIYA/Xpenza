import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";
import { TrendingUp, TrendingDown, Plus } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const transactions = [
    { id: 1, title: "Groceries", amount: -2500, date: "Today", icon: "🛒" },
    { id: 2, title: "Salary", amount: 85000, date: "Yesterday", icon: "💰" },
    { id: 3, title: "Coffee", amount: -150, date: "Yesterday", icon: "☕" },
    { id: 4, title: "Travel", amount: -4500, date: "Jan 15", icon: "✈️" },
  ];

  return (
    <MobileLayout>
      <div className="flex flex-col gap-6 px-4 pt-8 animate-fade-in">
        {/* Balance Card */}
        <div className="rounded-2xl bg-gradient-to-r from-primary to-purple-400 p-6 text-white shadow-lg">
          <p className="text-sm text-white/80">Total Balance</p>
          <h1 className="mt-2 text-4xl font-bold">₹1,26,850</h1>
          
          <div className="mt-6 flex gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-white/70">Income</p>
                <p className="text-sm font-semibold">₹85,000</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <TrendingDown className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-white/70">Expenses</p>
                <p className="text-sm font-semibold">₹24,500</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/add-expense")}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-card p-4 shadow-card transition-all active:scale-95"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light">
              <Plus className="h-5 w-5 text-primary" />
            </div>
            <span className="font-medium text-foreground">Add Expense</span>
          </button>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent Transactions</h2>
            <button className="text-sm font-medium text-primary">See all</button>
          </div>

          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-card"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
                    {transaction.icon}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{transaction.title}</p>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <p
                  className={`font-semibold ${
                    transaction.amount > 0 ? "text-green-500" : "text-foreground"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : ""}
                  ₹{Math.abs(transaction.amount).toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Index;
