import { PageHeader } from "@/components/ui/page-header";
import { SectionCard } from "@/components/ui/section-card";

const stats = [
  {
    label: "Згенеровано документів",
    value: "0",
  },
  {
    label: "Активні шаблони",
    value: "0",
  },
  {
    label: "Використання цього місяця",
    value: "0 / 100",
  },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Огляд workspace для AI-генерації описів товарів та SEO-контенту."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => (
          <SectionCard key={item.label}>
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              {item.value}
            </p>
          </SectionCard>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <SectionCard
          title="Швидкий старт"
          description="Тут пізніше можна розмістити форму генерації, шаблони або onboarding блок."
        >
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Placeholder зона для основного робочого сценарію користувача.
          </div>
        </SectionCard>

        <SectionCard
          title="Остання активність"
          description="Майбутній список останніх генерацій або історії змін."
        >
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Поки що історія порожня.
          </div>
        </SectionCard>
      </div>
    </div>
  );
}