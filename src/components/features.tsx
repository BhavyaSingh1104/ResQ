function Features() {
  const features = [
    {
      icon: "🚨",
      title: "Real-Time Alerts",
      description:
        "Receive verified disaster alerts instantly from multiple trusted sources.",
    },
    {
      icon: "🤖",
      title: "AI Summaries",
      description:
        "Complex reports are converted into short, easy-to-understand updates.",
    },
    {
      icon: "🗺️",
      title: "Interactive Maps",
      description:
        "Visualize incidents, shelters, and safe evacuation routes.",
    },
    {
      icon: "📱",
      title: "Mobile Ready",
      description:
        "Designed to work smoothly across phones, tablets, and desktops.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <section id="features" className="..."></section>
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Why Choose <span className="text-blue-600">CrisisAI?</span>
        </h2>

        <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
          AI-powered tools that help people and emergency responders make
          faster, smarter decisions during disasters.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="rounded-3xl border border-gray-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {feature.title}
              </h3>

              <p className="text-gray-500 mt-4">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;