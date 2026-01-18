import { ShoppingCart, Car, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategorySectionProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string) => void;
}

const textTags = ["Travel", "Car", "Home"];

const iconCategories = [
  { id: "shopping", icon: <ShoppingCart className="h-5 w-5" /> },
  { id: "car", icon: <Car className="h-5 w-5" /> },
  { id: "transport", icon: <Car className="h-5 w-5" /> },
  { id: "home", icon: <Home className="h-5 w-5" /> },
];

const CategorySection = ({ selectedCategory, onCategorySelect }: CategorySectionProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground">Category</h3>
      
      {/* Text Tags */}
      <div className="flex gap-2">
        {textTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onCategorySelect(tag.toLowerCase())}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-all",
              selectedCategory === tag.toLowerCase()
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Icon Grid */}
      <div className="grid grid-cols-4 gap-3">
        {iconCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className={cn(
              "flex h-14 w-full items-center justify-center rounded-2xl transition-all active:scale-95",
              selectedCategory === category.id
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground shadow-card"
            )}
          >
            {category.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
