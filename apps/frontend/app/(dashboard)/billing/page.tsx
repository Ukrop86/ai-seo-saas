import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";

export default function BillingPage() {
  return (
    <div>
      <PageHeader
        title="Billing"
        description="Майбутній розділ тарифів, usage, інвойсів та керування підпискою."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Current plan"
          description="Місце для інформації про поточний тариф користувача."
        >
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder: тарифний план
          </div>
        </SectionCard>

        <SectionCard
          title="Usage"
          description="Майбутня статистика використання генерацій та лімітів."
        >
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder: usage metrics
          </div>
        </SectionCard>
      </div>
    </div>
  );
}