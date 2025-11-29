import { BottomNav } from "@/components/BottomNav";
import { WalletCard } from "@/components/WalletCard";
import { CashflowWidget } from "@/components/CashflowWidget";
import { TransactionItem } from "@/components/TransactionItem";
import { NotificationSheet } from "@/components/NotificationSheet";
import { AddWalletDialog } from "@/components/AddWalletDialog";
import { TransferDialog } from "@/components/TransferDialog";
import { Button } from "@/components/ui/button";
import { Plus, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "@/context/DataContext";

const Index = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [addWalletOpen, setAddWalletOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const navigate = useNavigate();
  const { wallets, transactions, getTotalBalance } = useData();

  const totalBalance = getTotalBalance();

  // Calculate Income and Expense for Cashflow Widget
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header with curved background */}
      <div className="relative bg-gradient-to-br from-primary via-primary to-primary/90 pt-8 pb-32 px-6 rounded-b-[3rem]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-primary-foreground/80">Selamat datang kembali</p>
            <h1 className="text-xl font-bold text-primary-foreground">Budi Santoso</h1>
          </div>
          <NotificationSheet />
        </div>
      </div>

      {/* Floating Balance Card */}
      <div className="px-6 -mt-24 mb-6 relative z-10">
        <div className="bg-card rounded-3xl p-6 shadow-float">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Total Saldo</p>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="p-1 hover:bg-muted rounded-full transition-colors"
            >
              {showBalance ? 
                <Eye className="w-4 h-4 text-muted-foreground" /> : 
                <EyeOff className="w-4 h-4 text-muted-foreground" />
              }
            </button>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 truncate">
            {showBalance ? `Rp ${totalBalance.toLocaleString('id-ID')}` : "Rp ••••••••"}
          </h2>
          <div className="flex gap-3">
            <Button size="sm" className="flex-1" onClick={() => setAddWalletOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Dompet
            </Button>
            <Button size="sm" variant="outline" className="flex-1" onClick={() => setTransferOpen(true)}>
              <ArrowRight className="w-4 h-4 mr-2" />
              Transfer
            </Button>
          </div>
        </div>
      </div>

      {/* Wallets Section */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Dompet Saya</h3>
          <button 
            onClick={() => navigate('/wallets')}
            className="text-sm text-primary font-medium"
          >
            Lihat Semua
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {wallets.map((wallet, index) => (
            <WalletCard key={index} {...wallet} />
          ))}
        </div>
      </div>

      {/* Cashflow Widget */}
      <div className="px-6 mb-6">
        <CashflowWidget income={income} expense={expense} />
      </div>

      {/* Recent Transactions */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Transaksi Terakhir</h3>
          <button 
            onClick={() => navigate('/transactions')}
            className="text-sm text-primary font-medium hover:underline"
          >
            Lihat Semua
          </button>
        </div>
        <div className="bg-card rounded-2xl p-4 shadow-card">
          {transactions.slice(0, 5).map((transaction, index) => (
            <TransactionItem key={index} {...transaction} />
          ))}
          {transactions.length === 0 && (
            <p className="text-center text-muted-foreground text-sm py-4">Belum ada transaksi</p>
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate("/add-transaction")}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-float flex items-center justify-center transition-all hover:scale-110 z-40"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Dialogs */}
      <AddWalletDialog open={addWalletOpen} onOpenChange={setAddWalletOpen} />
      <TransferDialog open={transferOpen} onOpenChange={setTransferOpen} />

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default Index;
