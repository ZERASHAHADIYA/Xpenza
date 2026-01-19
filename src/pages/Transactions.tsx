import { useState } from "react";
import { ArrowUpRight, ArrowDownLeft, Filter, Search } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";

const Transactions = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | "income" | "expense">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allTransactions = [
    { id: 1, title: "Groceries", amount: -2500, date: "Today, 10:30 AM", category: "Shopping", icon: "🛒", type: "expense" },
    { id: 2, title: "Salary", amount: 85000, date: "Yesterday, 9:00 AM", category: "Income", icon: "💰", type: "income" },
    { id: 3, title: "Coffee", amount: -150, date: "Yesterday, 3:45 PM", category: "Food & Drinks", icon: "☕", type: "expense" },
    { id: 4, title: "Travel", amount: -4500, date: "Jan 15, 2:00 PM", category: "Transport", icon: "✈️", type: "expense" },
    { id: 5, title: "Freelance", amount: 25000, date: "Jan 14, 11:00 AM", category: "Income", icon: "💻", type: "income" },
    { id: 6, title: "Electricity Bill", amount: -2200, date: "Jan 12, 4:30 PM", category: "Bills", icon: "⚡", type: "expense" },
    { id: 7, title: "Restaurant", amount: -1800, date: "Jan 10, 8:00 PM", category: "Food & Drinks", icon: "🍽️", type: "expense" },
    { id: 8, title: "Bonus", amount: 15000, date: "Jan 8, 10:00 AM", category: "Income", icon: "🎁", type: "income" },
  ];

  const filteredTransactions = allTransactions.filter((t) => {
    const matchesFilter = activeFilter === "all" || t.type === activeFilter;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filters = [
    { key: "all", label: "All" },
    { key: "income", label: "Income" },
    { key: "expense", label: "Expense" },
  ] as const;

  return (
    <MobileLayout>
      <div className="flex flex-col gap-4 animate-fade-in">
        <Header title="Transactions" />

        <div className="flex flex-col gap-4 px-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground shadow-card focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`flex-1 rounded-xl py-2.5 text-sm font-medium transition-all ${
                  activeFilter === filter.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground shadow-card"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-green-50 p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <ArrowDownLeft className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm text-green-600">Income</span>
              </div>
              <p className="mt-2 text-xl font-bold text-green-700">₹1,25,000</p>
            </div>
            <div className="rounded-2xl bg-red-50 p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                  <ArrowUpRight className="h-4 w-4 text-red-600" />
                </div>
                <span className="text-sm text-red-600">Expense</span>
              </div>
              <p className="mt-2 text-xl font-bold text-red-700">₹11,150</p>
            </div>
          </div>

          {/* Transactions List */}
          <div className="space-y-3 pb-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-muted-foreground">
                {filteredTransactions.length} Transactions
              </h3>
              <button className="flex items-center gap-1 text-sm text-primary">
                <Filter className="h-4 w-4" />
                Filter
              </button>
            </div>

            {filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-card transition-all active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
                    {transaction.icon}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{transaction.title}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      transaction.amount > 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {transaction.amount > 0 ? "+" : "-"}₹{Math.abs(transaction.amount).toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-muted-foreground">{transaction.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Transactions;
