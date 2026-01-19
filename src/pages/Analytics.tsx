import { useState } from "react";
import { TrendingUp, TrendingDown, Calendar } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";

const Analytics = () => {
  const [activeTab, setActiveTab] = useState<"weekly" | "monthly" | "yearly">("monthly");

  const categories = [
    { name: "Shopping", amount: 12500, percentage: 35, color: "bg-purple-500" },
    { name: "Food & Drinks", amount: 8200, percentage: 23, color: "bg-orange-500" },
    { name: "Transport", amount: 6500, percentage: 18, color: "bg-blue-500" },
    { name: "Bills", amount: 5800, percentage: 16, color: "bg-green-500" },
    { name: "Entertainment", amount: 2800, percentage: 8, color: "bg-pink-500" },
  ];

  const weeklyData = [
    { day: "Mon", amount: 2500 },
    { day: "Tue", amount: 1800 },
    { day: "Wed", amount: 3200 },
    { day: "Thu", amount: 1500 },
    { day: "Fri", amount: 4200 },
    { day: "Sat", amount: 5500 },
    { day: "Sun", amount: 2100 },
  ];

  const maxAmount = Math.max(...weeklyData.map(d => d.amount));

  const tabs = [
    { key: "weekly", label: "Weekly" },
    { key: "monthly", label: "Monthly" },
    { key: "yearly", label: "Yearly" },
  ] as const;

  return (
    <MobileLayout>
      <div className="flex flex-col gap-4 animate-fade-in">
        <Header title="Analytics" />

        <div className="flex flex-col gap-4 px-4 pb-4">
          {/* Time Period Tabs */}
          <div className="flex gap-2 rounded-2xl bg-card p-1.5 shadow-card">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 rounded-xl py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-card p-4 shadow-card">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-foreground">₹1,25,000</p>
              <p className="text-sm text-muted-foreground">Total Income</p>
              <p className="mt-1 text-xs text-green-600">+12% from last month</p>
            </div>
            <div className="rounded-2xl bg-card p-4 shadow-card">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100">
                  <TrendingDown className="h-5 w-5 text-red-600" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-foreground">₹35,800</p>
              <p className="text-sm text-muted-foreground">Total Expenses</p>
              <p className="mt-1 text-xs text-red-600">-8% from last month</p>
            </div>
          </div>

          {/* Weekly Chart */}
          <div className="rounded-2xl bg-card p-4 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Spending Overview</h3>
              <button className="flex items-center gap-1 text-sm text-primary">
                <Calendar className="h-4 w-4" />
                This Week
              </button>
            </div>
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyData.map((data) => (
                <div key={data.day} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg bg-primary transition-all"
                    style={{ height: `${(data.amount / maxAmount) * 100}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{data.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="rounded-2xl bg-card p-4 shadow-card">
            <h3 className="mb-4 font-semibold text-foreground">Spending by Category</h3>
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{category.name}</span>
                    <span className="text-sm text-muted-foreground">₹{category.amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className={`h-2 rounded-full ${category.color} transition-all`}
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-2xl bg-card p-4 shadow-card">
            <h3 className="mb-4 font-semibold text-foreground">Top Expenses</h3>
            <div className="space-y-3">
              {categories.slice(0, 3).map((category, index) => (
                <div key={category.name} className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${category.color} text-white font-bold`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{category.name}</p>
                    <p className="text-sm text-muted-foreground">{category.percentage}% of total</p>
                  </div>
                  <p className="font-semibold text-foreground">₹{category.amount.toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Analytics;
