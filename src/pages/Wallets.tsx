import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import { AddWalletDialog } from "@/components/AddWalletDialog";
import { TransferDialog } from "@/components/TransferDialog";
import { BottomNav } from "@/components/BottomNav";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Wallets = () => {
  const navigate = useNavigate();
  const [addWalletOpen, setAddWalletOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  
  const wallets = [
    {
      id: 1,
      name: "BCA",
      type: "Bank",
      balance: 8500000,
      accountNumber: "**** 1234",
      color: "#0066CC",
      transactions: [
        { name: "Gaji Bulanan", amount: 5000000, type: "income", date: "2 hari lalu" },
        { name: "Belanja Supermarket", amount: -350000, type: "expense", date: "3 hari lalu" },
      ],
    },
    {
      id: 2,
      name: "GoPay",
      type: "E-Wallet",
      balance: 4250000,
      accountNumber: "0812-xxxx-5678",
      color: "#00AA13",
      transactions: [
        { name: "GoFood Order", amount: -45000, type: "expense", date: "Hari ini" },
        { name: "Top Up", amount: 500000, type: "income", date: "Kemarin" },
      ],
    },
    {
      id: 3,
      name: "Cash",
      type: "Kas",
      balance: 2250000,
      accountNumber: "Tunai",
      color: "#8B5CF6",
      transactions: [
        { name: "Kopi Pagi", amount: -25000, type: "expense", date: "Hari ini" },
        { name: "Tarik Tunai", amount: 1000000, type: "income", date: "Kemarin" },
      ],
    },
  ];

  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/90 pt-8 pb-12 px-6 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-primary-foreground">Dompet Saya</h1>
          <Button 
            size="sm" 
            variant="secondary" 
            className="gap-2"
            onClick={() => setAddWalletOpen(true)}
          >
            <Plus className="w-4 h-4" />
            Tambah
          </Button>
        </div>
        <p className="text-sm text-primary-foreground/80 mb-4">
          {wallets.length} dompet aktif
        </p>
        <div className="mt-4">
          <p className="text-xs text-primary-foreground/60 mb-1">Total Saldo</p>
          <h2 className="text-3xl font-bold text-primary-foreground">
            Rp {totalBalance.toLocaleString('id-ID')}
          </h2>
        </div>
      </div>

      {/* Wallet Cards */}
      <div className="px-6 -mt-6 space-y-4">
        {wallets.map((wallet) => (
          <Card key={wallet.id} className="overflow-hidden shadow-float">
            {/* Wallet Header */}
            <div
              className="p-6 text-white relative"
              style={{
                background: `linear-gradient(135deg, ${wallet.color}, ${wallet.color}dd)`,
              }}
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-xs opacity-80 mb-1">{wallet.type}</p>
                  <h3 className="text-xl font-bold">{wallet.name}</h3>
                </div>
                <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs opacity-80 mb-1">Saldo Tersedia</p>
                  <p className="text-2xl font-bold">
                    Rp {wallet.balance.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-80">{wallet.accountNumber}</p>
                </div>
              </div>

              {/* Card Design Elements */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10" />
              <div className="absolute bottom-4 right-8 w-8 h-8 rounded-full bg-white/10" />
            </div>

            {/* Recent Transactions */}
            <div className="p-4 bg-card">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-foreground">Transaksi Terakhir</h4>
                <button 
                  onClick={() => navigate("/transactions")}
                  className="text-xs text-primary font-medium flex items-center gap-1 hover:underline"
                >
                  Lihat Semua
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-2">
                {wallet.transactions.map((trx, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 hover:bg-muted/50 rounded-lg px-2 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          trx.type === "income" ? "bg-success/10" : "bg-destructive/10"
                        }`}
                      >
                        {trx.type === "income" ? (
                          <TrendingUp className="w-4 h-4 text-success" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{trx.name}</p>
                        <p className="text-xs text-muted-foreground">{trx.date}</p>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-semibold ${
                        trx.type === "income" ? "text-success" : "text-destructive"
                      }`}
                    >
                      {trx.type === "income" ? "+" : ""}
                      Rp {Math.abs(trx.amount).toLocaleString('id-ID')}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 gap-2 border-dashed"
                onClick={() => setTransferOpen(true)}
              >
                <ArrowRight className="w-4 h-4" />
                Transfer dari Dompet Ini
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="px-6 mt-6 grid grid-cols-2 gap-3">
        <Button 
          variant="outline" 
          className="gap-2"
          onClick={() => setAddWalletOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Dompet Baru
        </Button>
        <Button 
          className="gap-2"
          onClick={() => setTransferOpen(true)}
        >
          <ArrowRight className="w-4 h-4" />
          Transfer
        </Button>
      </div>

      {/* Dialogs */}
      <AddWalletDialog open={addWalletOpen} onOpenChange={setAddWalletOpen} />
      <TransferDialog open={transferOpen} onOpenChange={setTransferOpen} />

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default Wallets;
