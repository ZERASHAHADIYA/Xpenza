import { ShoppingCart, Plane, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickTag {
  id: string;
  icon: React.ReactNode;
  label: string;
}

interface QuickSelectTagsProps {
  selectedTag: string | null;
  onTagSelect: (tagId: string) => void;
}

const tags: QuickTag[] = [
  { id: "groceries", icon: <ShoppingCart className="h-4 w-4" />, label: "Groceries" },
  { id: "travel", icon: <Plane className="h-4 w-4" />, label: "Travel" },
];

const QuickSelectTags = ({ selectedTag, onTagSelect }: QuickSelectTagsProps) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {tags.map((tag) => {
        const isSelected = selectedTag === tag.id;
        return (
          <button
            key={tag.id}
            onClick={() => onTagSelect(tag.id)}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all whitespace-nowrap",
              isSelected
                ? "bg-primary-light text-primary"
                : "bg-card text-foreground shadow-card"
            )}
          >
            {isSelected ? <Check className="h-4 w-4" /> : tag.icon}
            {tag.label}
          </button>
        );
      })}
    </div>
  );
};

export default QuickSelectTags;
