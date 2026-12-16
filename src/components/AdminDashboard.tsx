import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";

interface Report {
  id: string;
  name: string;
  phone: string;
  disasterType: string;
  description: string;
  location: string;
  status: string;
  createdAt?: unknown;
}

function AdminDashboard() {
  const [reports, setReports] = useState<Report[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  useEffect(() => {
    const q = query(
      collection(db, "reports"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Report[];

      setReports(data);
    });

    return () => unsubscribe();
  }, []);

  const deleteReport = async (id: string) => {
    await deleteDoc(doc(db, "reports", id));
  };

  const verifyReport = async (id: string) => {
    await updateDoc(doc(db, "reports", id), {
      status: "Verified",
    });
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "Flood":
        return "🌊";
      case "Fire":
        return "🔥";
      case "Earthquake":
        return "🌍";
      case "Cyclone":
        return "🌪";
      case "Landslide":
        return "⛰️";
      default:
        return "🚨";
    }
  };

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.disasterType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      selectedFilter === "All" ||
      report.disasterType === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="bg-slate-100 py-24">
      <section id="dashboard" className="..."></section>
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Live Incident Dashboard
        </h2>

        <p className="text-center text-slate-500 mt-4">
          Real-time reports from Firestore
        </p>

        {/* Stats */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-12">

          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <h3 className="text-5xl font-bold text-blue-600">
              {reports.length}
            </h3>
            <p className="mt-3 text-gray-500">
              Total Reports
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <h3 className="text-5xl font-bold text-yellow-500">
              {reports.filter(r => r.status !== "Verified").length}
            </h3>
            <p className="mt-3 text-gray-500">
              Pending
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <h3 className="text-5xl font-bold text-green-600">
              {reports.filter(r => r.status === "Verified").length}
            </h3>
            <p className="mt-3 text-gray-500">
              Verified
            </p>
          </div>

        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="🔍 Search by name, location or disaster..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border p-4 mb-8"
        />

        {/* Filters */}

        <div className="flex flex-wrap gap-3 mb-10">

          {[
            "All",
            "Flood",
            "Fire",
            "Earthquake",
            "Cyclone",
            "Landslide",
          ].map((filter) => (

            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full px-5 py-2 transition ${
                selectedFilter === filter
                  ? "bg-blue-600 text-white"
                  : "border bg-white hover:bg-slate-100"
              }`}
            >
              {filter}
            </button>

          ))}

        </div>

        {/* Reports */}

        <div className="grid md:grid-cols-2 gap-8">

          {filteredReports.map((report) => (

            <div
              key={report.id}
              className="bg-white rounded-3xl border border-slate-200 p-8 shadow-lg hover:shadow-2xl transition"
            >

              <div className="flex justify-between items-center mb-6">

                <h3 className="text-2xl font-bold text-red-600">
                  {getIcon(report.disasterType)} {report.disasterType}
                </h3>

                <span
                  className={`px-4 py-1 rounded-full text-sm font-semibold ${
                    report.status === "Verified"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {report.status || "Pending"}
                </span>

              </div>

              <p>
                <strong>Name:</strong> {report.name}
              </p>

              <p>
                <strong>Phone:</strong> {report.phone}
              </p>

              <p className="mt-4">
                <strong>Description:</strong>
                <br />
                {report.description}
              </p>

              <p className="mt-4 text-green-700">
                📍 {report.location || "Location not shared"}
              </p>

              <div className="flex gap-4 mt-8">

                <button
                  onClick={() => verifyReport(report.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                >
                  Verify
                </button>

                <button
                  onClick={() => deleteReport(report.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;