import { cn } from "@/lib/utils";

interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
  type?: string;
}

const FormInput = ({ label, value, onChange, icon, type = "text" }: FormInputProps) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full rounded-2xl bg-card py-4 text-foreground shadow-card transition-all",
            "focus:outline-none focus:ring-2 focus:ring-primary/20",
            icon ? "pl-12 pr-4" : "px-4"
          )}
        />
      </div>
    </div>
  );
};

export default FormInput;
