import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, ClipboardList, Package, ShoppingCart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader, StatusBadge } from "@/components/page";
import { useI18n } from "@/lib/i18n";
import { stockStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Smart Spare Parts" },
      { name: "description", content: "Electrical spare parts overview." },
      { property: "og:title", content: "Dashboard — Smart Spare Parts" },
      { property: "og:description", content: "Electrical spare parts overview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

import { useInventory } from "@/lib/inventory-state";

function Dashboard() {
  const { parts, indents, orders: localOrders, notices: notifications } = useInventory();
  const { t, lang, dataLabel } = useI18n();
  const low = parts.filter((p) => stockStatus(p) !== "inStock");
  const stats = [
    { label: t("totalParts"), value: parts.length, icon: Package },
    { label: t("lowStock"), value: low.length, icon: AlertTriangle },
    {
      label: t("openIndents"),
      value: indents.filter((i) => i.status === "pending" || i.status === "draft").length,
      icon: ClipboardList,
    },
    {
      label: t("pendingPRs"),
      value: localOrders.filter((o) => o.status === "pending").length,
      icon: ShoppingCart,
    },
  ];
  const cats = Object.entries(
    parts.reduce<Record<string, number>>(
      (a, p) => ((a[p.category] = (a[p.category] ?? 0) + 1), a),
      {},
    ),
  );
  const max = Math.max(...cats.map(([, n]) => n));
  return (
    <div>
      <PageHeader title="navDashboard" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 p-4">
              <div className="min-w-0">
                <div className="truncate text-xs text-muted-foreground">{s.label}</div>
                <div className="mt-1 font-mono text-2xl font-semibold">{s.value}</div>
              </div>
              <s.icon className="size-5 shrink-0 text-primary" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("stockByCategory")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {cats.map(([c, n]) => (
              <div
                key={c}
                className="grid grid-cols-[6rem_minmax(0,1fr)_1.5rem] items-center gap-2 text-sm"
              >
                <span className="truncate text-muted-foreground">{dataLabel(c)}</span>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${(n / max) * 100}%` }}
                  />
                </div>
                <span className="font-mono text-end">{n}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("lowStockItems")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {low.map((p) => (
              <div
                key={p.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border p-2.5"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">
                    {lang === "ar" ? p.nameAr : p.nameEn}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    {p.code} · {p.qty}/{p.minQty}
                  </div>
                </div>
                <StatusBadge value={stockStatus(p)} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">{t("recentActivity")}</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {notifications.map((n) => (
              <div key={n.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 py-2 text-sm">
                <span className="truncate">{lang === "ar" ? n.titleAr : n.titleEn}</span>
                <span className="text-xs text-muted-foreground">{dataLabel(n.time)}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
