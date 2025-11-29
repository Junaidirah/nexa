import { ShoppingBag, Coffee, Utensils, Car, Home, Heart, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface TransactionItemProps {
  category: string;
  name: string;
  date: string;
  amount: number;
  type?: "income" | "expense" | "transfer";
  icon?: string;
}

const getCategoryIcon = (category: string) => {
  const icons: Record<string, any> = {
    shopping: ShoppingBag,
    food: Utensils,
    coffee: Coffee,
    transport: Car,
    home: Home,
    other: Heart,
    transfer: ArrowRightLeft,
  };
  return icons[category.toLowerCase()] || Heart;
};

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    shopping: "bg-blue-500",
    food: "bg-orange-500",
    coffee: "bg-amber-600",
    transport: "bg-indigo-500",
    home: "bg-emerald-500",
    other: "bg-pink-500",
    transfer: "bg-purple-500",
  };
  return colors[category.toLowerCase()] || "bg-gray-500";
};

export const TransactionItem = ({ category, name, date, amount, type, icon }: TransactionItemProps) => {
  const Icon = getCategoryIcon(category);
  const iconColorClass = getCategoryColor(category);
  const isExpense = type === "expense" || (type === "transfer") || amount < 0;
  const displayAmount = Math.abs(amount);

  return (
    <div className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        {icon ? (
          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", iconColorClass)}>
            <span className="text-lg">{icon}</span>
          </div>
        ) : (
          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", iconColorClass)}>
            <Icon className="w-5 h-5 text-white" />
          </div>
        )}
        <div>
          <p className="font-medium text-foreground text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </div>
      <div className={cn(
        "font-semibold text-sm",
        type === "income" ? "text-success" : "text-destructive"
      )}>
        {type === "income" ? "+" : "-"} Rp {displayAmount.toLocaleString('id-ID')}
      </div>
    </div>
  );
};
