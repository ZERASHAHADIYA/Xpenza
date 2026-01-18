import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SettingsItem {
  icon?: React.ReactNode;
  label: string;
  hasChevron?: boolean;
  onClick?: () => void;
}

interface SettingsSectionProps {
  title: string;
  items: SettingsItem[];
}

const SettingsSection = ({ title, items }: SettingsSectionProps) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="space-y-2">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className={cn(
              "flex w-full items-center gap-4 rounded-2xl bg-card p-4 shadow-card transition-all active:scale-[0.98]",
              item.hasChevron && "justify-between"
            )}
          >
            <div className="flex items-center gap-4">
              {item.icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  {item.icon}
                </div>
              )}
              <span className="font-medium text-foreground">{item.label}</span>
            </div>
            {item.hasChevron && (
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SettingsSection;
