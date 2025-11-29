import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { User, Settings, CreditCard, HelpCircle, LogOut, ChevronRight, Shield, Bell, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [name, setName] = useState("Budi Santoso");
  const [email, setEmail] = useState("budi.santoso@email.com");

  const handleMenuClick = (menu: string) => {
    toast({
      title: "Info",
      description: `Menu ${menu} akan segera tersedia!`,
    });
  };

  const handleLogout = () => {
    toast({
      title: "Logout",
      description: "Anda telah keluar dari aplikasi",
    });
    navigate("/auth");
  };

  const handleSaveProfile = () => {
    toast({
      title: "Profil berhasil diperbarui",
      description: "Perubahan profil Anda telah disimpan",
    });
    setEditDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="relative bg-gradient-to-br from-primary via-primary to-primary/90 pt-8 pb-32 px-6 rounded-b-[3rem]">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-primary-foreground">Profil</h1>
          <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="secondary">
                Edit
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profil</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button onClick={handleSaveProfile} className="w-full">
                  Simpan Perubahan
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20 border-4 border-primary-foreground/20">
            <AvatarImage src="" />
            <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground text-2xl font-bold">
              BS
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold text-primary-foreground mb-1">
              {name}
            </h2>
            <p className="text-sm text-primary-foreground/80">{email}</p>
            <p className="text-xs text-primary-foreground/60 mt-1">
              Member sejak Jan 2024
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-20 space-y-6">
        {/* Account Settings */}
        <div className="bg-card rounded-3xl p-6 shadow-float">
          <h2 className="text-lg font-semibold mb-4">Akun</h2>
          <div className="space-y-4">
            <button onClick={() => handleMenuClick("Edit Profil")} className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <User className="w-5 h-5" />
                </div>
                <span className="font-medium">Edit Profil</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <button onClick={() => handleMenuClick("Keamanan")} className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                  <Shield className="w-5 h-5" />
                </div>
                <span className="font-medium">Keamanan</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <button onClick={() => handleMenuClick("Metode Pembayaran")} className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                  <CreditCard className="w-5 h-5" />
                </div>
                <span className="font-medium">Metode Pembayaran</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* App Settings */}
        <div className="bg-card rounded-3xl p-6 shadow-float">
          <h2 className="text-lg font-semibold mb-4">Aplikasi</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 hover:bg-muted rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                  <Bell className="w-5 h-5" />
                </div>
                <span className="font-medium">Notifikasi</span>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between p-3 hover:bg-muted rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:scale-110 transition-transform">
                  <Moon className="w-5 h-5" />
                </div>
                <span className="font-medium">Mode Gelap</span>
              </div>
              <Switch 
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>

            <button onClick={() => handleMenuClick("Bantuan")} className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-xl transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <span className="font-medium">Bantuan & Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        <Button 
          variant="destructive" 
          className="w-full h-12 rounded-xl text-base font-medium shadow-lg hover:shadow-xl transition-all"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Keluar Aplikasi
        </Button>

        <div className="text-center px-6 pb-6">
          <p className="text-xs text-muted-foreground">
            Nexa made with Eunola
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
