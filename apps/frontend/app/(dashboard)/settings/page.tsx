import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        description="Майбутні налаштування workspace, бренду, шаблонів та параметрів генерації."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Workspace settings"
          description="Параметри робочого простору та базові налаштування продукту."
        >
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder: workspace settings
          </div>
        </SectionCard>

        <SectionCard
          title="Content preferences"
          description="Майбутні налаштування тону, стилю, мови та SEO-шаблонів."
        >
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder: content preferences
          </div>
        </SectionCard>
      </div>
    </div>
  );
}