import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Bell, AlertCircle, TrendingUp, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Notification {
  id: string;
  type: "warning" | "info" | "success";
  title: string;
  message: string;
  date: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "warning",
    title: "Budget Hampir Habis",
    message: "Budget Makanan sudah 90% terpakai bulan ini",
    date: "2 jam lalu",
    read: false,
  },
  {
    id: "2",
    type: "info",
    title: "Tagihan Listrik",
    message: "Jatuh tempo tagihan listrik dalam 3 hari",
    date: "1 hari lalu",
    read: false,
  },
  {
    id: "3",
    type: "success",
    title: "Goal Tercapai!",
    message: "Tabungan Liburan Bali sudah mencapai target",
    date: "2 hari lalu",
    read: true,
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "warning":
      return AlertCircle;
    case "success":
      return TrendingUp;
    default:
      return Calendar;
  }
};

const getColor = (type: string) => {
  switch (type) {
    case "warning":
      return "text-expense";
    case "success":
      return "text-income";
    default:
      return "text-primary";
  }
};

export const NotificationSheet = () => {
  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="relative p-2 rounded-full hover:bg-accent transition-colors">
          <Bell className="w-6 h-6 text-white" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-expense text-white border-0">
              {unreadCount}
            </Badge>
          )}
        </button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Notifikasi</SheetTitle>
          <SheetDescription>
            Pengingat dan update tentang keuangan Anda
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {mockNotifications.map((notification) => {
            const Icon = getIcon(notification.type);
            const colorClass = getColor(notification.type);
            
            return (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border ${
                  notification.read ? "bg-muted/50" : "bg-card"
                } cursor-pointer hover:shadow-md transition-all`}
              >
                <div className="flex gap-3">
                  <div className={`${colorClass} mt-1`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm">{notification.title}</h4>
                      {!notification.read && (
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {notification.date}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
};
