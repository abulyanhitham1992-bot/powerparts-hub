import { createFileRoute } from "@tanstack/react-router";
import { EntryDialog } from "@/components/entry-dialog";
import { useInventory } from "@/lib/inventory-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader, StatusBadge } from "@/components/page";
import { DataTable } from "@/components/data-table";
import { useI18n } from "@/lib/i18n";
import { stockStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/parts")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? search["q"] : "",
    cat: typeof search["cat"] === "string" ? search["cat"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Spare Parts — Smart Spare Parts" },
      { name: "description", content: "Electrical spare parts inventory." },
      { property: "og:title", content: "Spare Parts — Smart Spare Parts" },
      { property: "og:description", content: "Electrical spare parts inventory." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartsPage,
});

function PartsPage() {
  const { parts, setParts } = useInventory();
  const { t, lang, dataLabel } = useI18n();
  const { q, cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setQ = (q: string) => void navigate({ search: (prev) => ({ ...prev, q }), replace: true });
  const setCat = (cat: string) =>
    void navigate({ search: (prev) => ({ ...prev, cat }), replace: true });
  const cats = [...new Set(parts.map((p) => p.category))];
  const rows = parts.filter(
    (p) =>
      (!cat || p.category === cat) &&
      [p.code, p.nameEn, p.nameAr].join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div>
      <PageHeader
        title="navParts"
        action={
          <EntryDialog
            title="addPart"
            fields={[
              { key: "code", label: "code" },
              { key: "nameEn", label: "nameEn" },
              { key: "nameAr", label: "nameAr" },
              { key: "category", label: "category", options: cats },
              { key: "manufacturer", label: "manufacturer" },
              { key: "qty", label: "quantity", type: "number" },
              { key: "minQty", label: "minQty", type: "number" },
              { key: "location", label: "location" },
            ]}
            onSave={(d) =>
              setParts((prev) => [
                ...prev,
                {
                  id: crypto.randomUUID(),
                  code: d["code"] ?? "",
                  nameEn: d["nameEn"] ?? "",
                  nameAr: d["nameAr"] ?? "",
                  category: d["category"] ?? "",
                  manufacturer: d["manufacturer"] ?? "",
                  qty: Number(d["qty"]),
                  minQty: Number(d["minQty"]),
                  location: d["location"] ?? "",
                  tags: [],
                },
              ])
            }
          />
        }
      />
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("filter")}
        className="mb-3 max-w-md"
      />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {["", ...cats].map((c) => (
          <Button
            key={c || "all"}
            size="sm"
            variant={cat === c ? "default" : "outline"}
            onClick={() => setCat(c)}
            className="shrink-0"
          >
            {c ? dataLabel(c) : t("all")}
          </Button>
        ))}
      </div>
      {!rows.length && <p className="mb-3 text-sm text-muted-foreground">{t("emptyInventory")}</p>}
      <DataTable
        rows={rows}
        cols={[
          { key: "code", cell: (p) => <span className="font-mono text-xs">{p.code}</span> },
          { key: "name", cell: (p) => (lang === "ar" ? p.nameAr : p.nameEn) },
          { key: "category", cell: (p) => dataLabel(p.category) },
          { key: "quantity", cell: (p) => <span className="font-mono">{p.qty}</span> },
          { key: "minQty", cell: (p) => <span className="font-mono">{p.minQty}</span> },
          { key: "location", cell: (p) => <span className="font-mono text-xs">{p.location}</span> },
          { key: "status", cell: (p) => <StatusBadge value={stockStatus(p)} /> },
        ]}
      />
    </div>
  );
}
