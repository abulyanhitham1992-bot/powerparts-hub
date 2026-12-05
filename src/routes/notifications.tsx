import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, ClipboardList, RefreshCw, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page";
import { useI18n } from "@/lib/i18n";
import { notifications } from "@/lib/mock-data";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — VoltStock" }, { name: "description", content: "Stock, indent and SAP alerts." }] }),
  component: NotificationsPage,
});

const icons = { stock: AlertTriangle, indent: ClipboardList, sap: RefreshCw, order: ShoppingCart };

function NotificationsPage() {
  const { t, lang } = useI18n();
  const [items, setItems] = useState(notifications);
  const unread = items.filter((n) => !n.read).length;
  return (
    <div className="max-w-3xl">
      <PageHeader title="navNotifications" action={<Button size="sm" variant="outline" onClick={() => setItems((l) => l.map((n) => ({ ...n, read: true })))}>{t("markAllRead")}</Button>} />
      <p className="mb-3 text-sm text-muted-foreground">{unread} {t("unread")}</p>
      <div className="space-y-2">
        {items.map((n) => {
          const Icon = icons[n.kind];
          return (
            <Card key={n.id} className={n.read ? "opacity-70" : "border-s-4 border-s-primary"}>
              <CardContent className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-3">
                <Icon className="size-4 shrink-0 text-primary" />
                <span className="min-w-0 truncate text-sm">{lang === "ar" ? n.titleAr : n.titleEn}</span>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
