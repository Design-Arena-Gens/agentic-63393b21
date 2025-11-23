export default function Home() {
  const phases = [
    {
      name: "Foundation (Weeks 1-4)",
      focus: "Build movement quality, increase work capacity, reinforce technique.",
      priorities: ["Moderate weights (RPE 6-7)", "Controlled tempo", "Add 1 set weekly"],
    },
    {
      name: "Growth (Weeks 5-8)",
      focus: "Increase volume on compound lifts and chase progressive overload.",
      priorities: ["Push sets to RPE 8-9", "Introduce intensifiers (drop sets)", "Track rep PRs"],
    },
    {
      name: "Peak (Weeks 9-12)",
      focus: "Maximize hypertrophy with high effort while managing fatigue.",
      priorities: ["Top set + back-off structure", "Strategic deload in Week 10", "Dialed-in recovery work"],
    },
  ];

  const trainingSplit = [
    {
      day: "Monday",
      emphasis: "Upper Push + Chest",
      mainLifts: ["Barbell bench press 4x6-8", "Overhead press 3x8-10", "Incline DB press 3x10-12"],
      finishers: ["Cable fly metabolic set", "Triceps dips bodyweight AMRAP"],
    },
    {
      day: "Tuesday",
      emphasis: "Lower - Quad Bias",
      mainLifts: ["Back squat 5x5", "Front squat 3x8", "Leg press 4x12"],
      finishers: ["Walking lunges 3x14/leg", "Sissy squat or leg extension 3x15"],
    },
    {
      day: "Wednesday",
      emphasis: "Back Width + Rear Delts",
      mainLifts: ["Weighted pull-ups 5x6", "Chest-supported row 4x10", "Lat pulldown 3x12"],
      finishers: ["Straight-arm pulldown 3x15", "Rear delt fly giant set"],
    },
    {
      day: "Thursday",
      emphasis: "Restorative Conditioning",
      mainLifts: ["30 min incline walk or bike", "Mobility flow 20 min", "Core pillar circuit"],
      finishers: ["Contrast shower", "10 min diaphragmatic breathing"],
    },
    {
      day: "Friday",
      emphasis: "Lower - Glute/Ham",
      mainLifts: ["Romanian deadlift 4x6-8", "Hip thrust 4x10", "Hamstring curl 4x12"],
      finishers: ["Reverse lunge 3x12/leg", "Sled drag 4x40m"],
    },
    {
      day: "Saturday",
      emphasis: "Upper Pull + Arms",
      mainLifts: ["Pendlay row 4x8", "Incline row 4x12", "EZ-bar curl 3x10-12"],
      finishers: ["Cable curl + rope pushdown superset 3x15", "Face pull burnout"],
    },
    {
      day: "Sunday",
      emphasis: "Recovery + Prep",
      mainLifts: ["Full-body mobility 15 min", "Macro prep & grocery run", "Sleep hygiene checklist"],
      finishers: ["Light stretching", "Mindset priming"],
    },
  ];

  const nutritionTargets = [
    {
      label: "Calories",
      value: "15-16 cal/lb bodyweight",
      detail: "Slight surplus to drive lean mass; adjust +150 cal when weight stalls 2 weeks.",
    },
    {
      label: "Protein",
      value: "1.0-1.2 g/lb",
      detail: "Distribute across 4-5 meals; anchor each with 35-45 g complete protein.",
    },
    {
      label: "Carbohydrates",
      value: "1.8-2.5 g/lb",
      detail: "Front-load around training window; include 30-40 g fast carbs intra/post.",
    },
    {
      label: "Fats",
      value: "0.3-0.4 g/lb",
      detail: "Focus on omega-3s + monounsaturated sources for hormone support.",
    },
  ];

  const recoveryKeys = [
    {
      title: "Sleep Architecture",
      bullets: [
        "7.5-9 hours nightly, wind-down 60 min before bed.",
        "Cool, dark room; limit screens post 9 pm.",
        "Track HRV weekly to spot fatigue trends.",
      ],
    },
    {
      title: "Soft Tissue & Mobility",
      bullets: [
        "Twice-weekly 20 min tissue work (foam roll, lacrosse ball).",
        "Daily 10 min mobility: thoracic, hips, ankles.",
        "Deload: replace heavy eccentrics with tempo work and sled drags.",
      ],
    },
    {
      title: "Coach Check-ins",
      bullets: [
        "Weekly progress photo + scale weight + session ratings.",
        "Review logbook for rep PRs and adjust load prescriptions.",
        "Re-assess macros when body comp shifts 3-4 lbs.",
      ],
    },
  ];

  const mealIdeas = [
    {
      title: "Pre-Training (90 min out)",
      items: ["Jasmine rice 80 g", "Chicken thigh 150 g", "Pineapple 60 g", "5 g creatine + electrolytes"],
    },
    {
      title: "Post-Training",
      items: ["Cream of rice 70 g", "Whey isolate 1.5 scoops", "Blueberries 60 g", "Almond butter 15 g"],
    },
    {
      title: "Evening Meal",
      items: ["Lean beef 200 g", "Sweet potato 250 g", "Asparagus 100 g", "Olive oil drizzle"],
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(147,197,253,0.2),_transparent_55%)]" />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10 lg:px-16">
        <section className="grid gap-10 rounded-3xl border border-slate-800 bg-slate-900/70 p-10 shadow-[0_60px_120px_-40px_rgba(2,6,23,0.9)] backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Coach Templates
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Hypertrophy Blueprint
            </h1>
            <p className="text-lg text-slate-300">
              A 12-week bodybuilding system designed for steady muscle gain, structured recovery, and coach-level accountability. Track metrics weekly, own your logbook, and stay ahead of plateaus with intentional programming.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <p className="text-3xl font-semibold text-white">5</p>
                <p className="text-sm text-slate-400">Major compound lifts tracked for PRs</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <p className="text-3xl font-semibold text-white">12</p>
                <p className="text-sm text-slate-400">Weeks of periodized training & recovery</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <p className="text-3xl font-semibold text-white">4</p>
                <p className="text-sm text-slate-400">Nutrition checkpoints with macro updates</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="#training"
                className="inline-flex items-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Explore the training blocks &rarr;
              </a>
              <a
                href="#nutrition"
                className="inline-flex items-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Dial-in nutrition
              </a>
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/40 p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Weekly Rhythm</p>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3 rounded-2xl bg-slate-900/60 p-4">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <div>
                  <p className="font-semibold text-white">Monday - Heavy Upper</p>
                  <p>Pressing focus, logbook PR hunt, tempo-controlled accessories.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-slate-900/60 p-4">
                <span className="mt-1 h-2 w-2 rounded-full bg-green-400" />
                <div>
                  <p className="font-semibold text-white">Tuesday - Lower Volume</p>
                  <p>Quad-dominant leg day, mechanical drop sets, sissy squat finisher.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-slate-900/60 p-4">
                <span className="mt-1 h-2 w-2 rounded-full bg-rose-400" />
                <div>
                  <p className="font-semibold text-white">Friday - Posterior Chain</p>
                  <p>RDL top sets, hip thrust overload, sled work for metabolic conditioning.</p>
                </div>
              </li>
            </ul>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">
              Track readiness daily: sleep hours, morning bodyweight, stress. If HRV dips &gt;12% for 3 days, pull 1-2 sets per lift and emphasize recovery modalities.
            </div>
          </div>
        </section>

        <section id="training" className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Periodized Training Blocks</h2>
              <p className="text-slate-300">
                Execute each phase for four weeks. Log every top set, monitor RPE, and evaluate readiness at each Sunday check-in.
              </p>
            </div>
            <a
              href="https://docs.google.com/spreadsheets/d/blank"
              className="inline-flex items-center rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Download logbook template
            </a>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {phases.map((phase) => (
              <div
                key={phase.name}
                className="group h-full rounded-3xl border border-slate-800 bg-slate-900/60 p-7 transition hover:border-sky-500/60 hover:bg-slate-900/80"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {phase.name}
                </p>
                <p className="mt-4 text-lg text-slate-200">{phase.focus}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  {phase.priorities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 h-1.5 w-4 rounded-full bg-sky-400/70 transition group-hover:bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-semibold text-white">Weekly Split & Session Focus</h2>
            <p className="text-slate-300">
              Stick to the prescribed order. Every main lift has a top set at RPE 8-9 followed by back-off volume. Note rep PRs and rate session quality 1-5.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trainingSplit.map((day) => (
              <div key={day.day} className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{day.day}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{day.emphasis}</h3>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <div>
                    <p className="font-medium text-slate-200">Main Lifts</p>
                    <ul className="mt-1 space-y-1">
                      {day.mainLifts.map((lift) => (
                        <li key={lift} className="text-slate-400">
                          {lift}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-slate-200">Finishers / Notes</p>
                    <ul className="mt-1 space-y-1">
                      {day.finishers.map((finisher) => (
                        <li key={finisher} className="text-slate-400">
                          {finisher}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="nutrition"
          className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/50 p-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white">Nutrition Targets</h2>
            <p className="text-slate-300">
              Bias carbs around training to fuel performance and recovery. Recalculate macros whenever average bodyweight shifts by +/- 2%. Stay hydrated at 0.7 oz per lb.
            </p>
            <div className="grid gap-5">
              {nutritionTargets.map((target) => (
                <div key={target.label} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{target.label}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{target.value}</p>
                  <p className="mt-2 text-sm text-slate-300">{target.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/40 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Sample Plates</p>
            <div className="space-y-4">
              {mealIdeas.map((meal) => (
                <div key={meal.title} className="rounded-2xl bg-slate-900/60 p-4">
                  <p className="text-sm font-semibold text-white">{meal.title}</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-300">
                    {meal.items.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs text-slate-400">
              Aim for 80% whole foods, 20% flexible. Supplement stack: whey isolate, creatine monohydrate, vitamin D3+K2, omega-3s, electrolytes on heavy sweat days.
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {recoveryKeys.map((pillar) => (
            <div key={pillar.title} className="rounded-3xl border border-slate-800 bg-slate-900/50 p-7">
              <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {pillar.bullets.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400/70" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-white">Weekly Check-In Protocol</h2>
            <p className="text-slate-300">
              Every Sunday, send over your data to keep the plan responsive and dialed in. Consistency beats intensity, but we want both.
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <span>Bodyweight (7-day average), waist measurement, training volume summary.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-indigo-400" />
                <span>Top set videos for primary lifts (bench, squat, RDL, hip thrust, pull-up).</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-rose-400" />
                <span>Nutrition compliance score /10, recovery rating, stress & digestion notes.</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6 text-sm text-slate-300">
            <p className="font-semibold text-white">Coach Tip</p>
            <p className="mt-3">
              Miss less than 10% of programmed work. If a session slips, reschedule within 48 hours. Small deviations compound fast--protect momentum.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-slate-400">Need custom tweaks?</p>
            <p className="mt-2 text-sm text-slate-300">
              Drop your notes in the logbook or send a Loom breakdown. Updates go out Monday mornings.
            </p>
          </div>
        </section>

        <footer className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-950/60 p-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div>
            <p className="text-lg font-semibold text-white">Ready for the next block?</p>
            <p className="text-sm text-slate-400">
              Keep stacking wins. When you hit new PRs across the big five lifts, we level up the intensity techniques.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:justify-end">
            <a
              href="mailto:coach@hypertrophyblueprint.com?subject=Block%20Review"
              className="inline-flex items-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Submit check-in
            </a>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Book strategy call
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
