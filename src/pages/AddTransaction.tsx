import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Calendar as CalendarIcon, Coffee, ShoppingBag, Home as HomeIcon, Car, Heart, Gift, Briefcase, Utensils } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useData } from "@/context/DataContext";

const categories = [
  { id: 1, name: "Makanan", icon: Utensils, color: "bg-orange-500", key: "food" },
  { id: 2, name: "Transportasi", icon: Car, color: "bg-blue-500", key: "transport" },
  { id: 3, name: "Belanja", icon: ShoppingBag, color: "bg-pink-500", key: "shopping" },
  { id: 4, name: "Rumah", icon: HomeIcon, color: "bg-green-500", key: "home" },
  { id: 5, name: "Hiburan", icon: Gift, color: "bg-purple-500", key: "entertainment" },
  { id: 6, name: "Kesehatan", icon: Heart, color: "bg-red-500", key: "health" },
  { id: 7, name: "Gaji", icon: Briefcase, color: "bg-success", key: "salary" },
  { id: 8, name: "Lainnya", icon: Coffee, color: "bg-muted", key: "other" },
];

const AddTransaction = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { wallets, addTransaction } = useData();
  
  const [transactionType, setTransactionType] = useState<"expense" | "income" | "transfer">("expense");
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedWalletId, setSelectedWalletId] = useState<string>("");
  const [selectedToWalletId, setSelectedToWalletId] = useState<string>("");
  const [date, setDate] = useState<Date>(new Date());
  const [note, setNote] = useState("");

  const handleNumberClick = (num: string) => {
    if (num === "." && amount.includes(".")) return;
    if (amount === "0" && num !== ".") {
      setAmount(num);
    } else {
      setAmount(amount + num);
    }
  };

  const handleDelete = () => {
    setAmount(amount.slice(0, -1) || "0");
  };

  const handleClear = () => {
    setAmount("0");
  };

  const handleSave = () => {
    if (!amount || amount === "0") {
      toast({
        title: "Error",
        description: "Masukkan jumlah transaksi",
        variant: "destructive",
      });
      return;
    }
    if (transactionType !== "transfer" && !selectedCategory) {
      toast({
        title: "Error",
        description: "Pilih kategori",
        variant: "destructive",
      });
      return;
    }
    if (!selectedWalletId) {
      toast({
        title: "Error",
        description: "Pilih dompet",
        variant: "destructive",
      });
      return;
    }
    if (transactionType === "transfer" && !selectedToWalletId) {
      toast({
        title: "Error",
        description: "Pilih dompet tujuan",
        variant: "destructive",
      });
      return;
    }

    const categoryObj = categories.find(c => c.id === selectedCategory);
    
    addTransaction({
      category: transactionType === 'transfer' ? 'transfer' : (categoryObj?.key || 'other'),
      name: transactionType === 'transfer' ? 'Transfer' : (categoryObj?.name || 'Transaksi'),
      date: date.toISOString(),
      amount: parseInt(amount),
      type: transactionType,
      walletId: parseInt(selectedWalletId),
      toWalletId: transactionType === 'transfer' ? parseInt(selectedToWalletId) : undefined,
      note: note
    });

    toast({
      title: "Berhasil!",
      description: "Transaksi telah disimpan",
    });
    navigate("/home");
  };

  const filteredCategories = categories.filter(cat => {
    if (transactionType === "expense") return cat.id !== 7;
    if (transactionType === "income") return cat.id === 7 || cat.id === 8;
    return false;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary text-primary-foreground p-4 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            className="text-primary-foreground hover:bg-primary-foreground/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Tambah Transaksi</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <Tabs value={transactionType} onValueChange={(v) => setTransactionType(v as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="expense" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
              Pengeluaran
            </TabsTrigger>
            <TabsTrigger value="income" className="data-[state=active]:bg-success data-[state=active]:text-white">
              Pemasukan
            </TabsTrigger>
            <TabsTrigger value="transfer" className="data-[state=active]:bg-primary">
              Transfer
            </TabsTrigger>
          </TabsList>

          <TabsContent value={transactionType} className="space-y-6 mt-6">
            <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Jumlah</p>
                <p className="text-4xl font-bold text-primary">
                  Rp {parseInt(amount || "0").toLocaleString("id-ID")}
                </p>
              </div>
            </div>

            {transactionType !== "transfer" && (
              <div>
                <Label className="text-base font-semibold mb-3 block">Kategori</Label>
                <div className="grid grid-cols-4 gap-3">
                  {filteredCategories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={cn(
                          "flex flex-col items-center gap-2 p-3 rounded-xl transition-all",
                          selectedCategory === cat.id
                            ? "bg-primary text-primary-foreground shadow-lg scale-105"
                            : "bg-card hover:bg-muted"
                        )}
                      >
                        <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", cat.color)}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xs font-medium text-center">{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <Label>Dompet {transactionType === "transfer" ? "Asal" : ""}</Label>
                <Select value={selectedWalletId} onValueChange={setSelectedWalletId}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Pilih dompet" />
                  </SelectTrigger>
                  <SelectContent>
                    {wallets.map((wallet) => (
                      <SelectItem key={wallet.id} value={wallet.id.toString()}>
                        {wallet.name} - Rp {wallet.balance.toLocaleString("id-ID")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {transactionType === "transfer" && (
                <div>
                  <Label>Dompet Tujuan</Label>
                  <Select value={selectedToWalletId} onValueChange={setSelectedToWalletId}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Pilih dompet tujuan" />
                    </SelectTrigger>
                    <SelectContent>
                      {wallets.filter(w => w.id.toString() !== selectedWalletId).map((wallet) => (
                        <SelectItem key={wallet.id} value={wallet.id.toString()}>
                          {wallet.name} - Rp {wallet.balance.toLocaleString("id-ID")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label>Tanggal</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal mt-2",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP", { locale: id }) : <span>Pilih tanggal</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(d) => d && setDate(d)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label>Catatan (Opsional)</Label>
                <Textarea
                  placeholder="Tambahkan catatan..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="mt-2"
                  rows={3}
                />
              </div>
            </div>

            {/* Total Label */}
            <div className="flex justify-between items-center px-2">
               <span className="text-lg font-semibold">Total</span>
               <span className="text-lg font-bold text-primary">Rp {parseInt(amount || "0").toLocaleString("id-ID")}</span>
            </div>

            <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, ".", 0, "⌫"].map((key) => (
                  <Button
                    key={key}
                    variant="ghost"
                    className="h-14 text-lg font-semibold"
                    onClick={() => {
                      if (key === "⌫") handleDelete();
                      else handleNumberClick(key.toString());
                    }}
                  >
                    {key}
                  </Button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Button variant="outline" onClick={handleClear}>
                  Clear
                </Button>
                <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-secondary">
                  Simpan
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AddTransaction;
