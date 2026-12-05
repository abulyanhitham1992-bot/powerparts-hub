import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, StatusBadge } from "@/components/page";
import { DataTable } from "@/components/data-table";
import { useI18n } from "@/lib/i18n";
import { indents } from "@/lib/mock-data";

export const Route = createFileRoute("/indents")({
  head: () => ({ meta: [{ title: "SP & Indents — VoltStock" }, { name: "description", content: "Spare part requests and indents." }] }),
  component: IndentsPage,
});

function IndentsPage() {
  const { t } = useI18n();
  return (
    <div>
      <PageHeader title="navIndents" action={<Button size="sm"><Plus className="size-4" />{t("newIndent")}</Button>} />
      <DataTable rows={indents} cols={[
        { key: "indentNo", cell: (r) => <span className="font-mono text-xs">{r.no}</span> },
        { key: "requester", cell: (r) => r.requester },
        { key: "date", cell: (r) => r.date },
        { key: "items", cell: (r) => <span className="font-mono">{r.items}</span> },
        { key: "priority", cell: (r) => <StatusBadge value={r.priority} /> },
        { key: "status", cell: (r) => <StatusBadge value={r.status} /> },
      ]} />
    </div>
  );
}
