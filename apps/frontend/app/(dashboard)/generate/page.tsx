import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";

export default function GeneratePage() {
  return (
    <div>
      <PageHeader
        title="Generate"
        description="Сторінка майбутнього AI-генератора описів товарів, meta title, meta description, keywords та FAQ."
      />

      <SectionCard
        title="Generator workspace"
        description="На наступних етапах тут зʼявиться форма введення, вибір типу контенту та preview результату."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder: input panel
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder: generated content preview
          </div>
        </div>
      </SectionCard>
    </div>
  );
}