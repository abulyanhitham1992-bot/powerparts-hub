import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader, StatusBadge } from "@/components/page";
import { DataTable } from "@/components/data-table";
import { useI18n } from "@/lib/i18n";
import { parts, stockStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/parts")({
  head: () => ({ meta: [{ title: "Spare Parts — VoltStock" }, { name: "description", content: "Electrical spare parts inventory." }] }),
  component: PartsPage,
});

function PartsPage() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const cats = [...new Set(parts.map((p) => p.category))];
  const rows = parts.filter((p) => (!cat || p.category === cat) && [p.code, p.nameEn, p.nameAr].join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader title="navParts" action={<Button size="sm"><Plus className="size-4" />{t("addPart")}</Button>} />
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("filter")} className="mb-3 max-w-md" />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {["", ...cats].map((c) => (
          <Button key={c || "all"} size="sm" variant={cat === c ? "default" : "outline"} onClick={() => setCat(c)} className="shrink-0">{c || t("all")}</Button>
        ))}
      </div>
      <DataTable rows={rows} cols={[
        { key: "code", cell: (p) => <span className="font-mono text-xs">{p.code}</span> },
        { key: "name", cell: (p) => (lang === "ar" ? p.nameAr : p.nameEn) },
        { key: "category", cell: (p) => p.category },
        { key: "quantity", cell: (p) => <span className="font-mono">{p.qty}</span> },
        { key: "minQty", cell: (p) => <span className="font-mono">{p.minQty}</span> },
        { key: "location", cell: (p) => <span className="font-mono text-xs">{p.location}</span> },
        { key: "status", cell: (p) => <StatusBadge value={stockStatus(p)} /> },
      ]} />
    </div>
  );
}
