import Button from "./Button";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-blue-100 py-28">
      {/* Background blobs */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"></div>
      <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 text-center">
        <p className="mb-6 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
          🌍 AI Powered Emergency Response
        </p>

        <h1 className="max-w-5xl text-6xl font-extrabold leading-tight text-slate-900">
          Real-Time Disaster
          <span className="text-blue-600"> Intelligence</span>
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-8 text-slate-600">
          Stay informed with verified incidents, AI-powered summaries,
          weather alerts, and safe evacuation routes.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <Button text="🚨 Report Incident" />
          <Button text="🗺 Explore Map" />
        </div>
      </div>
    </section>
  );
}

export default Hero;