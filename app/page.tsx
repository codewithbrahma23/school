export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold text-blue-400">Ujan School ERP</h1>

          <nav className="hidden gap-8 md:flex">
            <a href="#" className="hover:text-blue-400">
              Features
            </a>
            <a href="#" className="hover:text-blue-400">
              Pricing
            </a>
            <a href="#" className="hover:text-blue-400">
              Contact
            </a>
            <a href="#" className="hover:text-blue-400">
              Login
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
        <span className="rounded-full bg-blue-600/20 px-4 py-2 text-sm text-blue-300">
          🚀 Next Generation School Management Platform
        </span>

        <h2 className="mt-8 max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Simplify School Management with
          <span className="text-blue-400"> Ujan School ERP</span>
        </h2>

        <p className="mt-8 max-w-3xl text-xl text-slate-400">
          Admissions, Student Information, Attendance, Fees, Exams, Timetables,
          Parent Communication and Analytics — all in one secure cloud platform.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <button className="rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold hover:bg-blue-700">
            Request Demo
          </button>

          <button className="rounded-lg border border-slate-700 px-8 py-4 text-lg hover:border-blue-400">
            View Features
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h3 className="mb-14 text-center text-4xl font-bold">
          Everything your school needs
        </h3>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Student Information",
              desc: "Manage student records, admissions, classes and academic history.",
            },
            {
              title: "Attendance",
              desc: "RFID, QR Code and biometric attendance with parent notifications.",
            },
            {
              title: "Fee Management",
              desc: "Online fee payments, invoices, reminders and financial reports.",
            },
            {
              title: "Examinations",
              desc: "Marks entry, report cards, grading and performance analytics.",
            },
            {
              title: "Parent Mobile App",
              desc: "Homework, attendance, notices and instant communication.",
            },
            {
              title: "Analytics Dashboard",
              desc: "Powerful reports to help school administrators make better decisions.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-800 bg-slate-900 p-8 transition hover:border-blue-500"
            >
              <h4 className="mb-4 text-2xl font-semibold">{feature.title}</h4>

              <p className="text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h3 className="text-4xl font-bold">
            Ready to modernize your school?
          </h3>

          <p className="mt-6 text-lg text-blue-100">
            Join schools that are transforming administration with Ujan School
            ERP.
          </p>

          <button className="mt-10 rounded-lg bg-white px-8 py-4 text-lg font-bold text-blue-700 hover:bg-slate-100">
            Schedule a Free Demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 Ujan Labs. All rights reserved.
      </footer>
    </main>
  );
}
