import { Home, ArrowLeftRight, PieChart, User, Plus } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  path: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem = ({ icon, label, isActive, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex flex-col items-center justify-center gap-1 px-3 py-2 transition-colors",
      isActive ? "text-primary" : "text-muted-foreground"
    )}
  >
    <div className="h-6 w-6">{icon}</div>
    <span className="text-xs font-medium">{label}</span>
  </button>
);

const BottomNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-nav shadow-nav">
      <div className="mx-auto flex max-w-md items-center justify-around px-4 pb-6 pt-2">
        <NavItem
          icon={<Home className="h-6 w-6" />}
          label="Home"
          path="/"
          isActive={isActive("/")}
          onClick={() => navigate("/")}
        />
        <NavItem
          icon={<ArrowLeftRight className="h-6 w-6" />}
          label="Transaction"
          path="/transactions"
          isActive={isActive("/transactions")}
          onClick={() => navigate("/transactions")}
        />
        
        {/* FAB Button */}
        <button
          onClick={() => navigate("/add-expense")}
          className={cn(
            "flex h-14 w-14 -translate-y-4 items-center justify-center rounded-full shadow-lg transition-transform active:scale-95",
            isActive("/add-expense")
              ? "bg-primary text-primary-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          <Plus className="h-7 w-7" strokeWidth={2.5} />
        </button>

        <NavItem
          icon={<PieChart className="h-6 w-6" />}
          label="Analytics"
          path="/analytics"
          isActive={isActive("/analytics")}
          onClick={() => navigate("/analytics")}
        />
        <NavItem
          icon={<User className="h-6 w-6" />}
          label="Account"
          path="/account"
          isActive={isActive("/account") || isActive("/edit-profile")}
          onClick={() => navigate("/account")}
        />
      </div>
    </nav>
  );
};

export default BottomNavigation;
