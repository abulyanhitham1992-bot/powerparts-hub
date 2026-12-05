import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, StatusBadge } from "@/components/page";
import { DataTable } from "@/components/data-table";
import { useI18n } from "@/lib/i18n";
import { localOrders } from "@/lib/mock-data";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "Local Orders / PR — VoltStock" }, { name: "description", content: "Local purchase requisitions." }] }),
  component: OrdersPage,
});

function OrdersPage() {
  const { t, lang } = useI18n();
  const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-SA" : "en-US", { style: "currency", currency: "SAR" });
  return (
    <div>
      <PageHeader title="navOrders" action={<Button size="sm"><Plus className="size-4" />{t("newPR")}</Button>} />
      <DataTable rows={localOrders} cols={[
        { key: "prNo", cell: (r) => <span className="font-mono text-xs">{r.no}</span> },
        { key: "supplier", cell: (r) => r.supplier },
        { key: "date", cell: (r) => r.date },
        { key: "amount", cell: (r) => <span className="font-mono">{fmt.format(r.amount)}</span> },
        { key: "status", cell: (r) => <StatusBadge value={r.status} /> },
      ]} />
    </div>
  );
}
