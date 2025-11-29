import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet, CreditCard, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const walletTypes = [
  { id: "cash", name: "Tunai", icon: Wallet, color: "#8B5CF6" },
  { id: "bank", name: "Bank", icon: CreditCard, color: "#3B82F6" },
  { id: "ewallet", name: "E-Wallet", icon: Smartphone, color: "#10B981" },
];

interface AddWalletDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddWalletDialog = ({ open, onOpenChange }: AddWalletDialogProps) => {
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const [selectedType, setSelectedType] = useState("cash");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Dompet Berhasil Ditambahkan!",
      description: `${name} dengan saldo Rp ${parseInt(balance).toLocaleString('id-ID')}`,
    });
    
    onOpenChange(false);
    setName("");
    setBalance("");
    setSelectedType("cash");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Tambah Dompet Baru</DialogTitle>
          <DialogDescription>
            Buat dompet baru untuk mengelola keuangan Anda
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="wallet-name">Nama Dompet</Label>
            <Input
              id="wallet-name"
              placeholder="Contoh: BCA, Gopay, Kas Rumah"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="wallet-balance">Saldo Awal</Label>
            <Input
              id="wallet-balance"
              type="number"
              placeholder="0"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Tipe Dompet</Label>
            <div className="grid grid-cols-3 gap-3">
              {walletTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedType === type.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Icon
                      className="w-6 h-6 mx-auto mb-2"
                      style={{ color: type.color }}
                    />
                    <p className="text-xs font-medium">{type.name}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <Button type="submit" className="w-full">
            Simpan Dompet
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};