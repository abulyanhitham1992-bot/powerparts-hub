import { createFileRoute } from "@tanstack/react-router";
import { Search, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader, StatusBadge } from "@/components/page";
import { useI18n } from "@/lib/i18n";
import { smartSearch, stockStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? search["q"] : "",
    mode: search["mode"] === "smart" ? "smart" : "basic",
  }),
  head: () => ({
    meta: [
      { title: "Search — Smart Spare Parts" },
      { name: "description", content: "Find spare parts with keyword or smart search." },
      { property: "og:title", content: "Search — Smart Spare Parts" },
      { property: "og:description", content: "Find spare parts with keyword or smart search." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

import { useInventory } from "@/lib/inventory-state";

function SearchPage() {
  const { parts } = useInventory();
  const { t, lang } = useI18n();
  const { q, mode } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setQ = (q: string) => void navigate({ search: (prev) => ({ ...prev, q }), replace: true });
  const setMode = (mode: string) =>
    void navigate({ search: (prev) => ({ ...prev, mode }), replace: true });
  const results =
    mode === "smart"
      ? smartSearch(q, parts)
      : q.trim()
        ? parts
            .filter((p) =>
              [p.code, p.nameEn, p.nameAr, p.manufacturer]
                .join(" ")
                .toLowerCase()
                .includes(q.toLowerCase()),
            )
            .map((part) => ({ part, score: 100 }))
        : [];
  return (
    <div className="max-w-3xl">
      <PageHeader title="navSearch" />
      <Tabs
        dir={lang === "ar" ? "rtl" : "ltr"}
        value={mode}
        onValueChange={setMode}
        className="mb-3"
      >
        <TabsList>
          <TabsTrigger value="basic">
            <Search className="size-4" />
            {t("navParts")}
          </TabsTrigger>
          <TabsTrigger value="smart">
            <Sparkles className="size-4" />
            {t("smartSearch")}
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <Input
        aria-label={t("searchPlaceholder")}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={mode === "smart" ? t("smartHint") : t("searchPlaceholder")}
        className="h-11"
      />
      {q.trim() && (
        <p className="mt-3 text-sm text-muted-foreground">
          {results.length} {t("results")}
        </p>
      )}
      <div className="mt-3 space-y-2">
        {q.trim() && !results.length && <p className="text-sm">{t("noResults")}</p>}
        {results.map(({ part: p, score }) => (
          <Card key={p.id}>
            <CardContent className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3">
              <div className="min-w-0">
                <div className="truncate font-medium">{lang === "ar" ? p.nameAr : p.nameEn}</div>
                <div className="truncate font-mono text-xs text-muted-foreground">
                  {p.code} · {p.manufacturer} · {p.location} · {p.qty}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <StatusBadge value={stockStatus(p)} />
                {mode === "smart" && (
                  <span className="font-mono text-xs text-primary">
                    {score}% {t("match")}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
