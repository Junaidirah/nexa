import { Card } from "@/components/ui/card";
import { Wallet, CreditCard, Smartphone } from "lucide-react";

interface WalletCardProps {
  name: string;
  balance: number;
  type: "cash" | "bank" | "ewallet";
  color: string;
}

const getIcon = (type: string) => {
  switch (type) {
    case "cash":
      return Wallet;
    case "bank":
      return CreditCard;
    case "ewallet":
      return Smartphone;
    default:
      return Wallet;
  }
};

export const WalletCard = ({ name, balance, type, color }: WalletCardProps) => {
  const Icon = getIcon(type);
  
  return (
    <Card 
      className="min-w-[160px] p-4 shadow-card hover:shadow-float transition-all duration-300 cursor-pointer"
      style={{
        background: `linear-gradient(135deg, ${color}, ${color}dd)`,
      }}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Icon className="w-5 h-5 text-white/90" />
          <div className="text-xs text-white/70 font-medium">{type.toUpperCase()}</div>
        </div>
        <div>
          <p className="text-xs text-white/80 mb-1">{name}</p>
          <p className="text-lg font-bold text-white">
            Rp {balance.toLocaleString('id-ID')}
          </p>
        </div>
      </div>
    </Card>
  );
};
