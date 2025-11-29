import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Plus, Target, TrendingUp, Calendar, DollarSign } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useData } from "@/context/DataContext";

const Goals = () => {
  const { toast } = useToast();
  const { goals, addGoal, updateGoal, wallets } = useData();

  const [open, setOpen] = useState(false);
  const [allocateOpen, setAllocateOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<number | null>(null);
  const [newGoal, setNewGoal] = useState({
    name: "",
    targetAmount: "",
    deadline: new Date(),
    icon: "🎯",
  });
  const [allocateAmount, setAllocateAmount] = useState("");
  const [selectedWalletId, setSelectedWalletId] = useState("");

  const handleCreateGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount) {
      toast({
        title: "Error",
        description: "Mohon isi semua field",
        variant: "destructive",
      });
      return;
    }

    addGoal({
      name: newGoal.name,
      targetAmount: parseInt(newGoal.targetAmount),
      currentAmount: 0,
      deadline: newGoal.deadline.toISOString(),
      icon: newGoal.icon,
    });

    setOpen(false);
    setNewGoal({ name: "", targetAmount: "", deadline: new Date(), icon: "🎯" });
    toast({
      title: "Berhasil!",
      description: "Goal baru telah dibuat",
    });
  };

  const handleAllocate = () => {
    if (!allocateAmount || !selectedWalletId || selectedGoal === null) {
      toast({
        title: "Error",
        description: "Mohon isi semua field",
        variant: "destructive",
      });
      return;
    }

    const amount = parseInt(allocateAmount);
    const goal = goals.find(g => g.id === selectedGoal);
    
    if (goal) {
      updateGoal(selectedGoal, {
        currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount)
      });
      
      // Note: In a real app, we should also deduct from the wallet balance here
      // But for now, we just update the goal
    }

    setAllocateOpen(false);
    setAllocateAmount("");
    setSelectedWalletId("");
    setSelectedGoal(null);
    toast({
      title: "Berhasil!",
      description: "Dana telah dialokasikan ke goal",
    });
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const diffTime = new Date(deadline).getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header matching Index.tsx */}
      <div className="relative bg-gradient-to-br from-primary via-primary to-primary/90 pt-8 pb-16 px-6 rounded-b-[3rem] shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary-foreground">Target Keuangan</h1>
            <p className="text-primary-foreground/80 text-sm">Wujudkan impian Anda</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
                <Plus className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Buat Goal Baru</DialogTitle>
                <DialogDescription>
                  Tentukan target keuangan yang ingin Anda capai
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>Icon</Label>
                  <Select value={newGoal.icon} onValueChange={(v) => setNewGoal({ ...newGoal, icon: v })}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["🎯", "🏖️", "💻", "🏠", "🚗", "🛡️", "💍", "🎓", "✈️", "🎮"].map((icon) => (
                        <SelectItem key={icon} value={icon}>
                          <span className="text-2xl">{icon}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Nama Goal</Label>
                  <Input
                    placeholder="contoh: Liburan ke Bali"
                    value={newGoal.name}
                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Target Jumlah</Label>
                  <Input
                    type="number"
                    placeholder="10000000"
                    value={newGoal.targetAmount}
                    onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Deadline</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal mt-2",
                          !newGoal.deadline && "text-muted-foreground"
                        )}
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        {format(newGoal.deadline, "PPP", { locale: id })}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <CalendarComponent
                        mode="single"
                        selected={newGoal.deadline}
                        onSelect={(d) => d && setNewGoal({ ...newGoal, deadline: d })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <Button onClick={handleCreateGoal} className="w-full">
                  Buat Goal
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-primary-foreground border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Target className="h-5 w-5" />
            <span className="text-sm font-medium">Total Target</span>
          </div>
          <p className="text-3xl font-bold">
            Rp {goals.reduce((sum, g) => sum + g.targetAmount, 0).toLocaleString("id-ID")}
          </p>
          <p className="text-sm text-primary-foreground/70 mt-1">
            Terkumpul: Rp {goals.reduce((sum, g) => sum + g.currentAmount, 0).toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      <div className="p-4 space-y-4 mt-4">
        {goals.map((goal) => {
          const progress = getProgressPercentage(goal.currentAmount, goal.targetAmount);
          const daysLeft = getDaysRemaining(goal.deadline);
          
          return (
            <div
              key={goal.id}
              className="bg-card rounded-2xl p-5 shadow-lg border border-border hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{goal.icon}</div>
                  <div>
                    <h3 className="font-bold text-lg">{goal.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {daysLeft > 0 ? `${daysLeft} hari lagi` : "Deadline terlewat"}
                    </p>
                  </div>
                </div>
                <Dialog open={allocateOpen && selectedGoal === goal.id} onOpenChange={(open) => {
                  setAllocateOpen(open);
                  if (open) setSelectedGoal(goal.id);
                  else setSelectedGoal(null);
                }}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Alokasi
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Alokasi Dana ke Goal</DialogTitle>
                      <DialogDescription>
                        Sisihkan uang dari dompet Anda ke goal ini
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <Label>Jumlah</Label>
                        <Input
                          type="number"
                          placeholder="100000"
                          value={allocateAmount}
                          onChange={(e) => setAllocateAmount(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label>Dari Dompet</Label>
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
                      <Button onClick={handleAllocate} className="w-full">
                        Alokasikan Dana
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold">{progress.toFixed(1)}%</span>
                </div>
                <Progress value={progress} className="h-3" />
                <div className="flex justify-between text-sm mt-2">
                  <span className="font-medium text-success">
                    Rp {goal.currentAmount.toLocaleString("id-ID")}
                  </span>
                  <span className="text-muted-foreground">
                    Target: Rp {goal.targetAmount.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  <span>Sisa: Rp {(goal.targetAmount - goal.currentAmount).toLocaleString("id-ID")}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{format(new Date(goal.deadline), "dd MMM yyyy", { locale: id })}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
};

export default Goals;
