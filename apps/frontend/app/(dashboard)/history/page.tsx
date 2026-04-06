import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";

export default function HistoryPage() {
  return (
    <div>
      <PageHeader
        title="History"
        description="Майбутня історія генерацій, експортів та збережених результатів."
      />

      <SectionCard
        title="Generation history"
        description="Пізніше тут буде таблиця або список з історією дій користувача."
      >
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
          Поки що записів немає.
        </div>
      </SectionCard>
    </div>
  );
}