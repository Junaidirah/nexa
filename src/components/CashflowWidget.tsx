import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";

interface CashflowWidgetProps {
  income: number;
  expense: number;
}

export const CashflowWidget = ({ income, expense }: CashflowWidgetProps) => {
  const total = income + expense;
  const incomePercentage = total > 0 ? (income / total) * 100 : 0;
  const expensePercentage = total > 0 ? (expense / total) * 100 : 0;

  return (
    <Card className="p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground/80 mb-4">Cashflow Bulan Ini</h3>
      
      <div className="space-y-4">
        {/* Income */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-foreground/70">Pemasukan</span>
            </div>
            <span className="font-semibold text-success">
              Rp {income.toLocaleString('id-ID')}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-success to-success/80 transition-all duration-500"
              style={{ width: `${incomePercentage}%` }}
            />
          </div>
        </div>

        {/* Expense */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-destructive" />
              <span className="text-foreground/70">Pengeluaran</span>
            </div>
            <span className="font-semibold text-destructive">
              Rp {expense.toLocaleString('id-ID')}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-destructive to-destructive/80 transition-all duration-500"
              style={{ width: `${expensePercentage}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
