import { cn } from "@/lib/utils";

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "default" | "outline";
}

const PrimaryButton = ({ children, className, variant = "default", ...props }: PrimaryButtonProps) => {
  return (
    <button
      className={cn(
        "w-full rounded-full py-4 text-base font-semibold transition-all active:scale-[0.98]",
        variant === "default"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border-2 border-primary bg-transparent text-primary hover:bg-primary-light",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
