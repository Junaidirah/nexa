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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRightLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockWallets = [
  { id: "1", name: "BCA", balance: 5000000 },
  { id: "2", name: "Gopay", balance: 250000 },
  { id: "3", name: "Cash", balance: 500000 },
];

interface TransferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const TransferDialog = ({ open, onOpenChange }: TransferDialogProps) => {
  const [fromWallet, setFromWallet] = useState("");
  const [toWallet, setToWallet] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const fromName = mockWallets.find((w) => w.id === fromWallet)?.name;
    const toName = mockWallets.find((w) => w.id === toWallet)?.name;

    toast({
      title: "Transfer Berhasil!",
      description: `Rp ${parseInt(amount).toLocaleString('id-ID')} dari ${fromName} ke ${toName}`,
    });

    onOpenChange(false);
    setFromWallet("");
    setToWallet("");
    setAmount("");
    setNote("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Transfer Antar Dompet</DialogTitle>
          <DialogDescription>
            Pindahkan saldo dari satu dompet ke dompet lainnya
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="from-wallet">Dari Dompet</Label>
            <Select value={fromWallet} onValueChange={setFromWallet} required>
              <SelectTrigger id="from-wallet">
                <SelectValue placeholder="Pilih dompet sumber" />
              </SelectTrigger>
              <SelectContent>
                {mockWallets.map((wallet) => (
                  <SelectItem
                    key={wallet.id}
                    value={wallet.id}
                    disabled={wallet.id === toWallet}
                  >
                    {wallet.name} (Rp {wallet.balance.toLocaleString('id-ID')})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-center">
            <div className="p-2 rounded-full bg-primary/10">
              <ArrowRightLeft className="w-5 h-5 text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="to-wallet">Ke Dompet</Label>
            <Select value={toWallet} onValueChange={setToWallet} required>
              <SelectTrigger id="to-wallet">
                <SelectValue placeholder="Pilih dompet tujuan" />
              </SelectTrigger>
              <SelectContent>
                {mockWallets.map((wallet) => (
                  <SelectItem
                    key={wallet.id}
                    value={wallet.id}
                    disabled={wallet.id === fromWallet}
                  >
                    {wallet.name} (Rp {wallet.balance.toLocaleString('id-ID')})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="transfer-amount">Jumlah Transfer</Label>
            <Input
              id="transfer-amount"
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="transfer-note">Catatan (Opsional)</Label>
            <Input
              id="transfer-note"
              placeholder="Catatan transfer"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" disabled={!fromWallet || !toWallet || fromWallet === toWallet}>
            Transfer Sekarang
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};