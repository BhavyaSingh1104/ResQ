import {
  AlertTriangle,
  Flame,
  CloudRain,
  Home,
  Bot,
  Clock,
} from "lucide-react";

const alerts = [
  {
    id: 1,
    icon: <CloudRain className="text-blue-500" size={22} />,
    title: "Flood Warning",
    location: "Bhopal",
    time: "2 mins ago",
    color: "bg-blue-50",
  },
  {
    id: 2,
    icon: <Flame className="text-red-500" size={22} />,
    title: "Fire Report",
    location: "Delhi",
    time: "5 mins ago",
    color: "bg-red-50",
  },
  {
    id: 3,
    icon: <AlertTriangle className="text-yellow-500" size={22} />,
    title: "Landslide Risk",
    location: "Shimla",
    time: "12 mins ago",
    color: "bg-yellow-50",
  },
  {
    id: 4,
    icon: <Home className="text-green-500" size={22} />,
    title: "Shelter Available",
    location: "Indore",
    time: "18 mins ago",
    color: "bg-green-50",
  },
];

function LiveAlerts() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-wider text-blue-600">
            LIVE EMERGENCY FEED
          </p>

          <h2 className="mt-3 text-5xl font-bold text-slate-900">
            Stay Updated Instantly
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-slate-500">
            Real-time alerts collected from trusted disaster agencies,
            weather services and AI monitoring systems.
          </p>

        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {/* Live Alerts */}

          <div className="lg:col-span-2 rounded-3xl bg-slate-50 p-8 shadow">

            <div className="mb-8 flex items-center justify-between">

              <h3 className="text-3xl font-bold">
                🚨 Live Alerts
              </h3>

              <span className="rounded-full bg-red-100 px-4 py-2 text-red-600 font-semibold">
                LIVE
              </span>

            </div>

            <div className="space-y-5">

              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-center justify-between rounded-2xl p-5 ${alert.color}`}
                >
                  <div className="flex items-center gap-4">

                    <div className="rounded-xl bg-white p-3 shadow">
                      {alert.icon}
                    </div>

                    <div>

                      <h4 className="font-bold text-lg">
                        {alert.title}
                      </h4>

                      <p className="text-slate-500">
                        📍 {alert.location}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-2 text-slate-500">

                    <Clock size={18} />

                    {alert.time}

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* AI Summary */}

          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white shadow-xl">

            <div className="flex items-center gap-3">

              <Bot size={35} />

              <h3 className="text-3xl font-bold">
                AI Summary
              </h3>

            </div>

            <p className="mt-8 leading-8 text-blue-100">

              Heavy rainfall is expected across Central India over the
              next 24 hours.

              <br /><br />

              Flood probability is highest in Bhopal, Vidisha and
              surrounding districts.

              <br /><br />

              Residents living near rivers are advised to evacuate to
              designated shelters.

              <br /><br />

              Emergency teams have already been deployed in affected
              regions.

            </p>

            <button className="mt-10 w-full rounded-xl bg-white py-4 font-bold text-blue-600 transition hover:scale-105">
              View Complete Report
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default LiveAlerts;