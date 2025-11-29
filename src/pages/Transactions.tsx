import { BottomNav } from "@/components/BottomNav";
import { TransactionItem } from "@/components/TransactionItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const mockTransactions = [
  {
    id: "1",
    name: "Indomaret",
    amount: -45000,
    category: "Belanja",
    date: "Hari ini, 14:30",
    icon: "🛒",
  },
  {
    id: "2",
    name: "Gaji Bulanan",
    amount: 8000000,
    category: "Gaji",
    date: "25 Nov 2024",
    icon: "💰",
  },
  {
    id: "3",
    name: "Starbucks",
    amount: -65000,
    category: "Makanan",
    date: "24 Nov 2024",
    icon: "☕",
  },
  {
    id: "4",
    name: "Transfer dari Andi",
    amount: 500000,
    category: "Transfer",
    date: "23 Nov 2024",
    icon: "💸",
  },
  {
    id: "5",
    name: "Listrik PLN",
    amount: -350000,
    category: "Tagihan",
    date: "22 Nov 2024",
    icon: "⚡",
  },
  {
    id: "6",
    name: "Alfamart",
    amount: -32000,
    category: "Belanja",
    date: "22 Nov 2024",
    icon: "🛒",
  },
  {
    id: "7",
    name: "Freelance Project",
    amount: 2500000,
    category: "Pemasukan Lain",
    date: "20 Nov 2024",
    icon: "💼",
  },
  {
    id: "8",
    name: "Bensin Pertamina",
    amount: -150000,
    category: "Transportasi",
    date: "19 Nov 2024",
    icon: "⛽",
  },
  {
    id: "9",
    name: "Netflix",
    amount: -186000,
    category: "Hiburan",
    date: "18 Nov 2024",
    icon: "🎬",
  },
  {
    id: "10",
    name: "Apotek",
    amount: -85000,
    category: "Kesehatan",
    date: "17 Nov 2024",
    icon: "💊",
  },
];

const Transactions = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterType, setFilterType] = useState("all");

  const filteredTransactions = mockTransactions.filter((transaction) => {
    const matchesSearch = transaction.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || transaction.category === filterCategory;
    const matchesType =
      filterType === "all" ||
      (filterType === "expense" && transaction.amount < 0) ||
      (filterType === "income" && transaction.amount > 0);

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-primary rounded-b-[32px] px-6 pt-8 pb-6 shadow-lg">
        <h1 className="text-2xl font-bold text-white mb-4">Semua Transaksi</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Cari transaksi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/95 border-0"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 flex gap-3 overflow-x-auto">
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Semua Tipe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Tipe</SelectItem>
            <SelectItem value="expense">Pengeluaran</SelectItem>
            <SelectItem value="income">Pemasukan</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            <SelectItem value="Makanan">Makanan</SelectItem>
            <SelectItem value="Transportasi">Transportasi</SelectItem>
            <SelectItem value="Belanja">Belanja</SelectItem>
            <SelectItem value="Tagihan">Tagihan</SelectItem>
            <SelectItem value="Hiburan">Hiburan</SelectItem>
            <SelectItem value="Gaji">Gaji</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="icon" className="shrink-0">
          <SlidersHorizontal className="w-4 h-4" />
        </Button>
      </div>

      {/* Transaction List */}
      <div className="px-6 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-muted-foreground">
            {filteredTransactions.length} Transaksi
          </h3>
        </div>
        
        {filteredTransactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            name={transaction.name}
            amount={transaction.amount}
            category={transaction.category}
            date={transaction.date}
            icon={transaction.icon}
          />
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Transactions;
