import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const disasterIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface DisasterReport {
  id: string;
  name: string;
  disasterType: string;
  description: string;
  location: string;
  status?: string;
}

function severityColor(status?: string) {
  switch (status) {
    case "Verified":
      return "text-green-700 bg-green-100";

    case "Pending":
      return "text-yellow-700 bg-yellow-100";

    default:
      return "text-blue-700 bg-blue-100";
  }
}

function MapPreview() {
  const [reports, setReports] = useState<DisasterReport[]>([]);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as DisasterReport[];

        setReports(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const getPosition = (location: string) => {
    if (!location) return null;

    const coords = location.split(",");

    if (coords.length !== 2) return null;

    return [
      Number(coords[0]),
      Number(coords[1]),
    ] as [number, number];
  };

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.location.toLowerCase().includes(search.toLowerCase()) ||
      report.disasterType.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      selectedFilter === "All" ||
      report.disasterType === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="bg-slate-100 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-blue-600 font-semibold uppercase tracking-wider">
            LIVE MAP
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            Disaster Monitoring Center
          </h2>

          <p className="mt-5 text-slate-500 max-w-3xl mx-auto">
            Live reports submitted by citizens across the country.
          </p>

        </div>

        {/* Stats */}

        <div className="grid gap-6 mt-12 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow">

            <h3 className="text-4xl font-bold text-red-600">
              {reports.length}
            </h3>

            <p className="mt-2 text-slate-500">
              Total Reports
            </p>

          </div>

          <div className="rounded-2xl bg-white p-6 shadow">

            <h3 className="text-4xl font-bold text-green-600">
              {reports.filter(r => r.status === "Verified").length}
            </h3>

            <p className="mt-2 text-slate-500">
              Verified
            </p>

          </div>

          <div className="rounded-2xl bg-white p-6 shadow">

            <h3 className="text-4xl font-bold text-yellow-500">
              {reports.filter(r => r.status !== "Verified").length}
            </h3>

            <p className="mt-2 text-slate-500">
              Pending
            </p>

          </div>

        </div>

        {/* Search */}

        <div className="mt-10">

          <input
            type="text"
            placeholder="Search location or disaster..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border p-4 shadow-sm"
          />

        </div>

        {/* Filters */}

        <div className="mt-6 flex flex-wrap gap-3">

          {[
            "All",
            "Flood",
            "Fire",
            "Earthquake",
            "Cyclone",
            "Landslide",
            "Other",
          ].map((item) => (

            <button
              key={item}
              onClick={() => setSelectedFilter(item)}
              className={`rounded-full px-5 py-2 transition ${
                selectedFilter === item
                  ? "bg-blue-600 text-white"
                  : "bg-white shadow hover:bg-blue-50"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        {/* MAP */}

        <div className="relative mt-10 rounded-3xl overflow-hidden shadow-2xl">

          <div className="absolute top-5 left-5 z-[1000] bg-white rounded-2xl p-5 shadow-xl">

            <h3 className="font-bold mb-3">
              Live Reports
            </h3>

            <p>Total: {filteredReports.length}</p>

          </div>

          <MapContainer
            center={[23.5, 78]}
            zoom={5}
            style={{
              height: "650px",
              width: "100%",
            }}
          >
            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredReports.map((report) => {

              const position = getPosition(report.location);

              if (!position) return null;

              return (

                <Marker
                  key={report.id}
                  position={position}
                  icon={disasterIcon}
                >

                  <Popup>

                    <div className="w-60 space-y-3">

                      <h3 className="text-xl font-bold">
                        🚨 {report.disasterType}
                      </h3>

                      <p>
                        <strong>Reported By:</strong><br />
                        {report.name}
                      </p>

                      <p>
                        <strong>Description:</strong><br />
                        {report.description}
                      </p>

                      <p>
                        📍 {report.location}
                      </p>

                      <span
                        className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${severityColor(
                          report.status
                        )}`}
                      >
                        {report.status || "Pending"}
                      </span>

                    </div>

                  </Popup>

                </Marker>

              );

            })}

          </MapContainer>

        </div>

      </div>
    </section>
  );
}

export default MapPreview;