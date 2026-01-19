import { Delete, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface NumericKeypadProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  type?: "expenses" | "income";
}

const NumericKeypad = ({ onKeyPress, onBackspace, onClear, type = "expenses" }: NumericKeypadProps) => {
  const isIncome = type === "income";
  const accentColor = isIncome ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600";

  const handleKeyPress = (key: string) => {
    if (key === "backspace") {
      onBackspace();
    } else if (key === "clear") {
      onClear();
    } else {
      onKeyPress(key);
    }
  };

  return (
    <div className="space-y-2">
      {/* Row 1: 1 2 3 */}
      <div className="grid grid-cols-3 gap-2">
        {["1", "2", "3"].map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95 hover:shadow-md"
          >
            {key}
          </button>
        ))}
      </div>
      
      {/* Row 2: 4 5 6 */}
      <div className="grid grid-cols-3 gap-2">
        {["4", "5", "6"].map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95 hover:shadow-md"
          >
            {key}
          </button>
        ))}
      </div>
      
      {/* Row 3: 7 8 9 */}
      <div className="grid grid-cols-3 gap-2">
        {["7", "8", "9"].map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95 hover:shadow-md"
          >
            {key}
          </button>
        ))}
      </div>
      
      {/* Row 4: backspace, 0, ., clear */}
      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={() => handleKeyPress("backspace")}
          className="flex h-14 items-center justify-center rounded-2xl bg-muted text-foreground transition-all active:scale-95 hover:bg-muted/80"
        >
          <Delete className="h-5 w-5" />
        </button>
        <button
          onClick={() => handleKeyPress("0")}
          className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95 hover:shadow-md"
        >
          0
        </button>
        <button
          onClick={() => handleKeyPress(".")}
          className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95 hover:shadow-md"
        >
          .
        </button>
        <button
          onClick={() => handleKeyPress("clear")}
          className={cn(
            "flex h-14 items-center justify-center rounded-2xl text-white transition-all active:scale-95",
            accentColor
          )}
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default NumericKeypad;
