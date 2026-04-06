import Link from "next/link";

const features = [
  {
    title: "Опис товару",
    text: "Створюйте структуровані, зрозумілі та продаючі описи без ручного переписування кожної картки.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 5.5h10M7 9.5h10M7 13.5h6M5 3.5h14a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z" />
      </svg>
    ),
  },
  {
    title: "Meta title",
    text: "Отримуйте готові SEO-заголовки для пошукової видачі швидко, системно та в єдиному стилі.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6.5h16M4 12h10M4 17.5h7" />
        <rect x="3" y="4" width="18" height="16" rx="2" />
      </svg>
    ),
  },
  {
    title: "Meta description",
    text: "Генеруйте короткі SEO-описи, які пояснюють цінність товару і допомагають не втрачати час на рутину.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 7.5h10M7 11.5h10M7 15.5h8" />
        <path d="M5 4.5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Z" />
      </svg>
    ),
  },
  {
    title: "Ключові слова та FAQ",
    text: "Формуйте SEO-основу сторінки в одному місці: ключові слова, FAQ і корисну структуру для каталогу.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 17v.01" />
        <path d="M9.1 9a3 3 0 1 1 4.8 2.4c-.96.72-1.9 1.45-1.9 2.6" />
        <path d="M12 22c5.523 0 10-4.03 10-9S17.523 4 12 4 2 8.03 2 13c0 2.265.93 4.335 2.47 5.92.35.36.53.84.47 1.34l-.32 2.74 2.73-.7c.5-.13 1.03-.02 1.46.24A10.8 10.8 0 0 0 12 22Z" />
      </svg>
    ),
  },
];

const steps = [
  {
    step: "Крок 1",
    title: "Вводите дані товару",
    text: "Назва, категорія, короткий опис, мова та ключові параметри — без складного онбордингу.",
  },
  {
    step: "Крок 2",
    title: "Обираєте тип контенту",
    text: "Опис товару, meta title, meta description, ключові слова або FAQ — усе в одному потоці.",
  },
  {
    step: "Крок 3",
    title: "Отримуєте готовий результат",
    text: "Копіюєте, редагуєте та швидко переносите контент у магазин без втрати часу на рутину.",
  },
];

const audiences = [
  "Власники інтернет-магазинів",
  "SEO спеціалісти",
  "Маркетологи",
  "E-commerce агенції",
];

const compareBad = [
  "Ручне написання кожного опису окремо",
  "Нерівний стиль у різних картках товарів",
  "Meta і FAQ часто відкладаються на потім",
  "Багато часу йде на рутину замість росту каталогу",
];

const compareGood = [
  "Опис, meta і FAQ в одному сценарії",
  "Єдина структура контенту для всього магазину",
  "Швидкий старт для нових товарів",
  "Менше ручної роботи для команди",
];

export default function HomePage() {
  return (
    <main className="landing-bg min-h-screen text-slate-900">
      <div className="hero-glow hero-glow--one" />
      <div className="hero-glow hero-glow--two" />
      <div className="hero-glow hero-glow--three" />

      <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <header className="glass-card sticky top-4 z-30 mb-10 rounded-2xl px-5 py-4 reveal-up">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium tracking-wide text-sky-700">
                AI SEO SaaS
              </div>
              <div className="mt-1 text-lg font-semibold text-slate-950">
                Контент для магазину
              </div>
            </div>

            <nav className="hidden items-center gap-6 md:flex">
              <a href="#mozhlyvosti" className="text-sm text-slate-600 transition hover:text-slate-950">
                Можливості
              </a>
              <a href="#yak-pratsiuie" className="text-sm text-slate-600 transition hover:text-slate-950">
                Як це працює
              </a>
              <a href="#wow" className="text-sm text-slate-600 transition hover:text-slate-950">
                До / після
              </a>
              <a href="#pryklad" className="text-sm text-slate-600 transition hover:text-slate-950">
                Приклад
              </a>
              <a href="#dlia-koho" className="text-sm text-slate-600 transition hover:text-slate-950">
                Для кого
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="soft-button rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700"
              >
                Увійти в продукт
              </Link>
            </div>
          </div>
        </header>

        

        <section className="grid items-center gap-12 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <div className="max-w-3xl reveal-up reveal-up-delay-1">
            <div className="hero-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-sky-800">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              AI для описів товарів і SEO контенту
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {["До 30 секунд", "SEO + опис + FAQ", "Єдиний стиль для каталогу"].map((item) => (
                <div key={item} className="metric-chip rounded-full px-4 py-2 text-sm font-medium text-slate-700">
                  {item}
                </div>
              ))}
            </div>

            <h1 className="section-title mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Перетворіть хаотичні картки товарів у швидкий AI-процес
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Генеруйте описи товарів, meta title, meta description, ключові слова та FAQ
              в одному інтерфейсі. Менше ручної роботи, швидший запуск товарів і
              стабільний SEO-контент для всього магазину.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/generate"
                className="soft-button rounded-2xl bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Спробувати зараз
              </Link>

              <Link
                href="/dashboard"
                className="soft-button rounded-2xl border border-sky-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-sky-50"
              >
                Перейти в кабінет
              </Link>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="hero-badge rounded-2xl px-4 py-4">
                <div className="text-xs uppercase tracking-wide text-slate-500">Швидкість</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">Менше рутини для команди</div>
              </div>
              <div className="hero-badge rounded-2xl px-4 py-4">
                <div className="text-xs uppercase tracking-wide text-slate-500">Системність</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">Єдиний стандарт для каталогу</div>
              </div>
              <div className="hero-badge rounded-2xl px-4 py-4">
                <div className="text-xs uppercase tracking-wide text-slate-500">Масштабування</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">Швидший запуск нових товарів</div>
              </div>
            </div>
          </div>

          <div className="relative reveal-up reveal-up-delay-2">
            <div className="mock-window rounded-[28px] p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-300" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-300" />
                  <span className="ml-3 text-xs font-medium text-slate-500">
                    Генератор SEO контенту
                  </span>
                </div>

                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Згенеровано
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="rounded-3xl border border-sky-100 bg-sky-50/70 p-4">
                  <div className="text-sm font-semibold text-slate-900">
                    Дані товару
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="mock-pill rounded-2xl px-4 py-3">
                      <div className="text-xs text-slate-500">Назва товару</div>
                      <div className="mt-1 text-sm font-medium text-slate-800">
                        Кавоварка автоматична Barista Home Pro
                      </div>
                    </div>

                    <div className="mock-pill rounded-2xl px-4 py-3">
                      <div className="text-xs text-slate-500">Категорія</div>
                      <div className="mt-1 text-sm font-medium text-slate-800">
                        Побутова техніка / Кавоварки
                      </div>
                    </div>

                    <div className="mock-pill rounded-2xl px-4 py-3">
                      <div className="text-xs text-slate-500">Мова</div>
                      <div className="mt-1 text-sm font-medium text-slate-800">
                        Українська
                      </div>
                    </div>

                    <div className="mock-pill rounded-2xl px-4 py-3">
                      <div className="text-xs text-slate-500">Типи контенту</div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {["Опис", "Meta", "FAQ"].map((type) => (
                          <span
                            key={type}
                            className="rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-medium text-sky-700"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-sky-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm">
                      Згенерувати контент
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-sky-100 bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        Результат
                      </div>
                      <div className="mt-1 text-xs text-slate-500">
                        Готово до копіювання та вставки
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="rounded-xl border border-sky-100 bg-white px-3 py-2 text-xs font-medium text-slate-600">
                        Копіювати
                      </button>
                      <button className="rounded-xl border border-sky-100 bg-sky-50 px-3 py-2 text-xs font-medium text-sky-700">
                        Згенерувати ще
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <div className="mock-tab mock-tab--active rounded-full px-3 py-1.5 text-xs font-semibold">
                      Опис
                    </div>
                    <div className="mock-tab rounded-full px-3 py-1.5 text-xs font-semibold">
                      Meta
                    </div>
                    <div className="mock-tab rounded-full px-3 py-1.5 text-xs font-semibold">
                      FAQ
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-4">
                      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Опис товару
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        Автоматична кавоварка для дому та офісу, яка поєднує стильний
                        дизайн, швидке приготування напоїв і насичений смак кави.
                        Підходить для щоденного використання та допомагає отримувати
                        стабільний результат без зайвих налаштувань.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-sky-100 bg-white p-4">
                      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Meta title
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        Автоматична кавоварка для дому — купити онлайн
                      </p>
                    </div>

                    <div className="rounded-2xl border border-sky-100 bg-white p-4">
                      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        FAQ
                      </div>
                      <ul className="mt-2 space-y-2 text-sm text-slate-700">
                        <li>• Чи підходить для щоденного використання?</li>
                        <li>• Чи є автоматичне очищення?</li>
                        <li>• Який тип кави підтримує?</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50/80 px-4 py-3">
                    <div className="text-xs text-emerald-700">Статус</div>
                    <div className="mt-1 text-sm font-semibold text-emerald-900">
                      Контент готовий для картки товару
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 shadow-md backdrop-blur md:block">
              <div className="text-xs text-slate-500">Час підготовки</div>
              <div className="mt-1 text-sm font-semibold text-slate-900">
                до 30 секунд
              </div>
            </div>

            <div className="absolute right-2 -top-4 hidden rounded-2xl border border-sky-100 bg-white/95 px-4 py-3 shadow-md backdrop-blur xl:block">              <div className="text-xs text-slate-500">Формати</div>
              <div className="mt-1 text-sm font-semibold text-slate-900">
                SEO + опис + FAQ
              </div>
            </div>
          </div>
        </section>

        <section id="mozhlyvosti" className="py-12 lg:py-16">
          <div className="mx-auto max-w-3xl text-center reveal-up">
            <div className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-medium text-sky-800">
              Можливості сервісу
            </div>
            <h2 className="section-title mt-5 text-3xl font-semibold text-slate-950 sm:text-4xl">
              Все, що потрібно для контенту товарної сторінки
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Один інструмент для створення контенту, який допомагає швидше запускати
              нові товари, економити час команди та тримати каталог в єдиному стилі.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((item, index) => (
              <div
                key={item.title}
                className={`soft-card rounded-3xl p-6 reveal-up reveal-up-delay-${Math.min(index + 1, 3)}`}
              >
                <div className="inline-flex rounded-2xl bg-sky-100 p-3 text-sky-700">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="yak-pratsiuie" className="py-12 lg:py-16">
          <div className="section-surface section-surface--blue p-8 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
              <div className="reveal-up">
                <div className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-medium text-sky-800">
                  Простий процес
                </div>
                <h2 className="section-title mt-5 text-3xl font-semibold text-slate-950 sm:text-4xl">
                  Як це працює
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Мінімум дій від користувача, максимум готового результату —
                  без перевантаженого інтерфейсу і без зайвих кроків.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {steps.map((item, index) => (
                  <div
                    key={item.step}
                    className={`soft-card rounded-3xl p-6 reveal-up reveal-up-delay-${Math.min(index + 1, 3)}`}
                  >
                    <div className="text-sm font-semibold text-sky-700">
                      {item.step}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="wow" className="py-12 lg:py-16">
          <div className="mx-auto max-w-3xl text-center reveal-up">
            <div className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-medium text-sky-800">
              До / після
            </div>
            <h2 className="section-title mt-5 text-3xl font-semibold text-slate-950 sm:text-4xl">
              Від хаотичного ручного процесу до системного AI-потоку
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Найсильніший ефект сервісу — не лише швидкість, а порядок у роботі з контентом.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="compare-card compare-card--bad p-7 reveal-up reveal-up-delay-1">
              <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                Без AI
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                Повільно, вручну, без єдиної структури
              </h3>

              <div className="mt-6 space-y-3">
                {compareBad.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="compare-card compare-card--good p-7 reveal-up reveal-up-delay-2">
              <div className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700">
                З AI сервісом
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                Швидко, структуровано, готово до вставки в магазин
              </h3>

              <div className="mt-6 space-y-3">
                {compareGood.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/80 p-4">
                <div className="text-xs uppercase tracking-wide text-slate-500">
                  Результат для бізнесу
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Швидший запуск карток товарів, менше хаосу в контенті та простіше масштабування каталогу.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="pryklad" className="py-12 lg:py-16">
          <div className="section-surface p-8 sm:p-10">
            <div className="max-w-3xl reveal-up">
              <div className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-medium text-sky-800">
                Приклад результату
              </div>

              <h2 className="section-title mt-5 text-3xl font-semibold text-slate-950 sm:text-4xl">
                Готовий SEO контент без ручного складання з нуля
              </h2>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                Нижче приклад того, як може виглядати результат генерації для товарної
                сторінки в інтернет-магазині: швидко, чисто і готово до адаптації.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="soft-card rounded-3xl p-6 reveal-up reveal-up-delay-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Meta description
                  </div>
                  <div className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                    SEO блок
                  </div>
                </div>

                <p className="mt-3 text-base leading-8 text-slate-700">
                  Купити сучасну кавоварку для дому з швидким приготуванням, насиченим
                  смаком і зручним щоденним використанням. Підходить для тих, хто цінує
                  комфорт, стабільний результат і доставку по Україні.
                </p>

                <div className="mt-6 border-t border-sky-100 pt-6">
                  <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Ключові слова
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["кавоварка", "купити кавоварку", "кавоварка для дому", "автоматична кавоварка"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-sky-50 px-3 py-1.5 text-sm text-sky-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="soft-card rounded-3xl bg-sky-50/70 p-6 reveal-up reveal-up-delay-2">
                <div className="text-sm font-semibold text-slate-900">
                  Що отримує користувач
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    "Швидкий старт для нових товарів",
                    "Менше ручної роботи для SEO і контент-менеджера",
                    "Єдина структура контенту для магазину",
                    "Основа для подальшого редагування та масштабування",
                  ].map((point) => (
                    <div
                      key={point}
                      className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="dlia-koho" className="py-12 lg:py-16">
          <div className="mx-auto max-w-3xl text-center reveal-up">
            <div className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-medium text-sky-800">
              Цільова аудиторія
            </div>
            <h2 className="section-title mt-5 text-3xl font-semibold text-slate-950 sm:text-4xl">
              Для кого цей сервіс
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Платформа створена для тих, хто щодня працює з товарами, картками магазину
              та SEO-контентом.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {audiences.map((item, index) => (
              <div
                key={item}
                className={`soft-card rounded-3xl px-6 py-7 reveal-up reveal-up-delay-${Math.min(index + 1, 3)}`}
              >
                <div className="text-lg font-semibold text-slate-950">{item}</div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Сервіс допомагає швидше підготувати контент і привести товарні сторінки до єдиного стандарту.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="glass-card cta-panel rounded-[32px] px-8 py-12 text-center sm:px-12 reveal-up">
            <div className="mx-auto max-w-3xl">
              <div className="hero-badge inline-flex rounded-full px-4 py-2 text-sm font-medium text-sky-800">
                Спробуйте в роботі
              </div>

              <h2 className="section-title mt-5 text-3xl font-semibold text-slate-950 sm:text-5xl">
                Запускайте товарний контент швидше — без хаосу і без зайвої рутини
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Перейдіть до продукту і побудуйте процес створення описів, SEO-блоків та FAQ
                швидше, простіше та системніше.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/generate"
                  className="soft-button rounded-2xl bg-sky-600 px-7 py-4 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  Спробувати безкоштовно
                </Link>

                <Link
                  href="/dashboard"
                  className="soft-button rounded-2xl border border-sky-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 hover:bg-sky-50"
                >
                  Відкрити кабінет
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {["До 30 секунд", "Без зайвих налаштувань", "Для SEO і e-commerce команд"].map((item) => (
                  <div key={item} className="metric-chip rounded-full px-4 py-2 text-sm text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-sky-100 py-8 text-sm text-slate-500">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} AI SEO SaaS</div>
            <div className="flex gap-4">
              <a href="#mozhlyvosti" className="hover:text-slate-700">
                Можливості
              </a>
              <a href="#yak-pratsiuie" className="hover:text-slate-700">
                Як це працює
              </a>
              <a href="#dlia-koho" className="hover:text-slate-700">
                Для кого
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}