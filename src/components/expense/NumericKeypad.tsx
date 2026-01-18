import { Delete, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface NumericKeypadProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onClear: () => void;
}

const NumericKeypad = ({ onKeyPress, onBackspace, onClear }: NumericKeypadProps) => {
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
    <div className="space-y-3">
      {/* Row 1: 1 2 3 */}
      <div className="grid grid-cols-3 gap-3">
        {["1", "2", "3"].map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95"
          >
            {key}
          </button>
        ))}
      </div>
      
      {/* Row 2: 4 5 6 */}
      <div className="grid grid-cols-3 gap-3">
        {["4", "5", "6"].map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95"
          >
            {key}
          </button>
        ))}
      </div>
      
      {/* Row 3: 7 8 9 */}
      <div className="grid grid-cols-3 gap-3">
        {["7", "8", "9"].map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95"
          >
            {key}
          </button>
        ))}
      </div>
      
      {/* Row 4: backspace, 0, ., clear */}
      <div className="grid grid-cols-4 gap-3">
        <button
          onClick={() => handleKeyPress("backspace")}
          className="flex h-14 items-center justify-center rounded-2xl bg-card text-foreground shadow-keypad transition-all active:scale-95"
        >
          <Delete className="h-5 w-5" />
        </button>
        <button
          onClick={() => handleKeyPress("0")}
          className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95"
        >
          0
        </button>
        <button
          onClick={() => handleKeyPress(".")}
          className="flex h-14 items-center justify-center rounded-2xl bg-card text-lg font-semibold text-foreground shadow-keypad transition-all active:scale-95"
        >
          +
        </button>
        <button
          onClick={() => handleKeyPress("clear")}
          className="flex h-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-all active:scale-95"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default NumericKeypad;
