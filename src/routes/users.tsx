import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/page";
import { DataTable } from "@/components/data-table";
import { useI18n } from "@/lib/i18n";
import { users as seed } from "@/lib/mock-data";

export const Route = createFileRoute("/users")({
  head: () => ({ meta: [{ title: "Users — VoltStock" }, { name: "description", content: "Manage users and roles." }] }),
  component: UsersPage,
});

function UsersPage() {
  const { t } = useI18n();
  const [users, setUsers] = useState(seed);
  return (
    <div>
      <PageHeader title="navUsers" action={<Button size="sm"><Plus className="size-4" />{t("addUser")}</Button>} />
      <DataTable rows={users} cols={[
        { key: "name", cell: (u) => <span className="font-medium">{u.name}</span> },
        { key: "email", cell: (u) => <span className="text-muted-foreground">{u.email}</span> },
        { key: "role", cell: (u) => u.role },
        { key: "status", cell: (u) => (
          <label className="flex items-center gap-2 text-sm">
            <Switch checked={u.active} onCheckedChange={(v) => setUsers((l) => l.map((x) => (x.id === u.id ? { ...x, active: v } : x)))} />
            {t(u.active ? "active" : "inactive")}
          </label>
        ) },
      ]} />
    </div>
  );
}
