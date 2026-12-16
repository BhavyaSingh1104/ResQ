import {
  ShieldAlert,
  CloudRain,
  MapPinned,
  Bot,
} from "lucide-react";

function DashboardPreview() {
  return (
    <section className="bg-slate-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-blue-400 font-semibold">
            LIVE PREVIEW
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Your Emergency Dashboard
          </h2>

          <p className="mt-5 text-slate-400 max-w-2xl mx-auto">
            Monitor disasters, weather, AI insights and emergency
            resources from one intelligent dashboard.
          </p>

        </div>

        <div className="mt-16 rounded-3xl bg-slate-800 p-8 shadow-2xl">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl bg-slate-700 p-6">
              <ShieldAlert className="text-red-400" size={40} />
              <h3 className="mt-4 text-xl font-bold">
                Active Alerts
              </h3>
              <p className="mt-2 text-slate-400">
                82 verified emergency alerts.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-700 p-6">
              <CloudRain className="text-blue-400" size={40} />
              <h3 className="mt-4 text-xl font-bold">
                Weather
              </h3>
              <p className="mt-2 text-slate-400">
                Heavy rainfall expected.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-700 p-6">
              <MapPinned className="text-green-400" size={40} />
              <h3 className="mt-4 text-xl font-bold">
                Safe Routes
              </h3>
              <p className="mt-2 text-slate-400">
                AI suggests safest evacuation paths.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-700 p-6">
              <Bot className="text-purple-400" size={40} />
              <h3 className="mt-4 text-xl font-bold">
                AI Summary
              </h3>
              <p className="mt-2 text-slate-400">
                Flood risk HIGH in North Zone.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default DashboardPreview;