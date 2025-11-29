import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingDown, TrendingUp, Calendar, ChevronRight, ArrowUpDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { BottomNav } from "@/components/BottomNav";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Category {
  name: string;
  spent: number;
  budget: number;
  color: string;
  icon: string;
  transactions: { name: string; amount: number; date: string }[];
}

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("thisMonth");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const categories: Category[] = [
    { 
      name: "Makanan & Minuman", 
      spent: 2000000, 
      budget: 2500000, 
      color: "#FF6B6B", 
      icon: "🍽️",
      transactions: [
        { name: "Makan Siang", amount: 45000, date: "Hari ini" },
        { name: "Kopi Pagi", amount: 25000, date: "Hari ini" },
        { name: "Makan Malam", amount: 80000, date: "Kemarin" },
      ]
    },
    { 
      name: "Transport", 
      spent: 800000, 
      budget: 1000000, 
      color: "#4ECDC4", 
      icon: "🚗",
      transactions: [
        { name: "Grab ke Kantor", amount: 35000, date: "Hari ini" },
        { name: "Bensin", amount: 200000, date: "2 hari lalu" },
      ]
    },
    { 
      name: "Belanja", 
      spent: 1500000, 
      budget: 1500000, 
      color: "#95E1D3", 
      icon: "🛍️",
      transactions: [
        { name: "Belanja Bulanan", amount: 350000, date: "Kemarin" },
        { name: "Pakaian", amount: 450000, date: "3 hari lalu" },
      ]
    },
    { 
      name: "Hiburan", 
      spent: 600000, 
      budget: 500000, 
      color: "#F38181", 
      icon: "🎮",
      transactions: [
        { name: "Nonton Bioskop", amount: 100000, date: "Kemarin" },
        { name: "Game", amount: 200000, date: "5 hari lalu" },
      ]
    },
    { 
      name: "Tagihan", 
      spent: 900000, 
      budget: 1000000, 
      color: "#AA96DA", 
      icon: "📱",
      transactions: [
        { name: "Listrik", amount: 300000, date: "1 minggu lalu" },
        { name: "Internet", amount: 400000, date: "1 minggu lalu" },
      ]
    },
  ];

  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0);

  const income = 5000000;

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    setDetailOpen(true);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/90 pt-8 pb-8 px-6 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-primary-foreground">Laporan</h1>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[140px] bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="thisMonth">Bulan Ini</SelectItem>
              <SelectItem value="lastMonth">Bulan Lalu</SelectItem>
              <SelectItem value="thisYear">Tahun Ini</SelectItem>
              <SelectItem value="lastYear">Tahun Lalu</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-sm text-primary-foreground/80">Analisis keuangan Anda</p>
      </div>

      {/* Summary Cards */}
      <div className="px-6 -mt-4 mb-6 grid grid-cols-2 gap-3">
        <Card className="p-4 shadow-float">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-xs text-muted-foreground">Pemasukan</p>
          </div>
          <h2 className="text-xl font-bold text-success">
            Rp {income.toLocaleString('id-ID')}
          </h2>
        </Card>

        <Card className="p-4 shadow-float">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-destructive" />
            </div>
            <p className="text-xs text-muted-foreground">Pengeluaran</p>
          </div>
          <h2 className="text-xl font-bold text-destructive">
            Rp {totalSpent.toLocaleString('id-ID')}
          </h2>
        </Card>
      </div>

      {/* Net Balance */}
      <div className="px-6 mb-6">
        <Card className="p-5 shadow-card bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Selisih Bulan Ini</p>
              <h2 className="text-2xl font-bold text-foreground">
                Rp {(income - totalSpent).toLocaleString('id-ID')}
              </h2>
            </div>
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
              <ArrowUpDown className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Progress 
              value={(totalSpent / income) * 100} 
              className="h-2 flex-1"
            />
            <span className="text-xs font-medium text-muted-foreground">
              {Math.round((totalSpent / income) * 100)}%
            </span>
          </div>
        </Card>
      </div>

      {/* Spending Breakdown */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Breakdown Pengeluaran</h3>
        </div>

        {/* Donut Chart */}
        <Card className="p-6 mb-4 shadow-card">
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="20"
                />
                {categories.map((cat, index) => {
                  const previousTotal = categories
                    .slice(0, index)
                    .reduce((sum, c) => sum + c.spent, 0);
                  const offset = (previousTotal / totalSpent) * 251.2;
                  const length = (cat.spent / totalSpent) * 251.2;

                  return (
                    <circle
                      key={cat.name}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={cat.color}
                      strokeWidth="20"
                      strokeDasharray={`${length} 251.2`}
                      strokeDashoffset={-offset}
                      className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                      onClick={() => handleCategoryClick(cat)}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="text-lg font-bold">100%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-2">
            {categories.map((cat) => (
              <div 
                key={cat.name} 
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => handleCategoryClick(cat)}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-sm flex-1">{cat.name}</span>
                <span className="text-sm font-semibold">
                  {Math.round((cat.spent / totalSpent) * 100)}%
                </span>
                <span className="text-xs text-muted-foreground">
                  Rp {cat.spent.toLocaleString('id-ID')}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Budget Progress */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Progress Budget</h3>
          <button className="text-sm text-primary font-medium hover:underline">
            Edit Budget
          </button>
        </div>

        <div className="space-y-3">
          {categories.map((cat) => {
            const percentage = (cat.spent / cat.budget) * 100;
            const isOverBudget = percentage > 100;

            return (
              <Card
                key={cat.name}
                className="p-4 shadow-card hover:shadow-float transition-all cursor-pointer"
                onClick={() => handleCategoryClick(cat)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl">{cat.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-sm">{cat.name}</h4>
                      <span
                        className={`text-xs font-medium ${
                          isOverBudget ? "text-destructive" : "text-muted-foreground"
                        }`}
                      >
                        {Math.round(percentage)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Rp {cat.spent.toLocaleString('id-ID')}</span>
                      <span>/</span>
                      <span>Rp {cat.budget.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
                <Progress
                  value={Math.min(percentage, 100)}
                  className={`h-2 ${isOverBudget ? "[&>div]:bg-destructive" : "[&>div]:bg-success"}`}
                />
                {isOverBudget && (
                  <p className="text-xs text-destructive font-medium mt-2">
                    ⚠️ Melebihi budget Rp {(cat.spent - cat.budget).toLocaleString('id-ID')}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Category Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="text-2xl">{selectedCategory?.icon}</span>
              {selectedCategory?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedCategory && (
            <div className="space-y-4 mt-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Pengeluaran</span>
                  <span className="font-bold">Rp {selectedCategory.spent.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Budget</span>
                  <span className="font-semibold">Rp {selectedCategory.budget.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Sisa</span>
                  <span className={`font-semibold ${
                    selectedCategory.spent > selectedCategory.budget ? 'text-destructive' : 'text-success'
                  }`}>
                    Rp {Math.abs(selectedCategory.budget - selectedCategory.spent).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Transaksi Terakhir</h4>
                <div className="space-y-2">
                  {selectedCategory.transactions.map((trx, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center justify-between p-3 bg-card border border-border rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-sm">{trx.name}</p>
                        <p className="text-xs text-muted-foreground">{trx.date}</p>
                      </div>
                      <span className="font-semibold text-destructive">
                        -Rp {trx.amount.toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => setDetailOpen(false)}
              >
                Tutup
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
};

export default Analytics;