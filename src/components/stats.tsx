function Stats() {
  const stats = [
    {
      title: "Incidents",
      value: "1,240+",
      icon: "🌍",
    },
    {
      title: "Active Alerts",
      value: "82",
      icon: "🚨",
    },
    {
      title: "Relief Shelters",
      value: "54",
      icon: "🏕",
    },
    {
      title: "AI Reports",
      value: "3,480",
      icon: "🤖",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="text-5xl">{item.icon}</div>

            <h2 className="text-4xl font-bold mt-4 text-blue-600">
              {item.value}
            </h2>

            <p className="mt-2 text-gray-500">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;