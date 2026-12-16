import { Camera, MapPinned, Send, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

function ReportIncident() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    disasterType: "",
    description: "",
    location: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      setFormData((prev) => ({
        ...prev,
        location: `${position.coords.latitude.toFixed(
          5
        )}, ${position.coords.longitude.toFixed(5)}`,
      }));
    });
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await addDoc(collection(db, "reports"), {
      ...formData,
      status: "Pending",
      createdAt: new Date(),
    });

    alert("Incident submitted successfully!");

    setFormData({
      name: "",
      phone: "",
      disasterType: "",
      description: "",
      location: "",
    });

  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};

  return (
    <section id="report" className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-wider text-red-600">
            REPORT INCIDENT
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            Help Others Stay Safe
          </h2>

          <p className="mt-5 text-slate-500">
            Submit verified disaster reports to help authorities respond faster.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-14 rounded-3xl bg-slate-50 p-10 shadow-xl"
        >

          <div className="grid gap-8 md:grid-cols-2">

            <div>

              <label className="font-semibold">
                Full Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border p-4"
                placeholder="John Doe"
              />

            </div>

            <div>

              <label className="font-semibold">
                Phone Number
              </label>

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border p-4"
                placeholder="+91 9876543210"
              />

            </div>

          </div>

          <div className="mt-8">

            <label className="font-semibold">
              Disaster Type
            </label>

            <select
              name="disasterType"
              value={formData.disasterType}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-4"
            >
              <option value="">Select</option>
              <option>Flood</option>
              <option>Fire</option>
              <option>Earthquake</option>
              <option>Landslide</option>
              <option>Cyclone</option>
              <option>Other</option>
            </select>

          </div>

          <div className="mt-8">

            <label className="font-semibold">
              Incident Description
            </label>

            <textarea
              rows={6}
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-4"
              placeholder="Describe what happened..."
            />

          </div>

          <div className="mt-8">

            <label className="font-semibold">
              Photo Evidence
            </label>

            <div className="mt-3 rounded-xl border-2 border-dashed border-slate-300 p-8 text-center">

              <Camera size={50} className="mx-auto text-blue-600" />

              <p className="mt-3 text-slate-500">
                Upload an image of the incident
              </p>

              <input
                type="file"
                className="mt-5"
              />

            </div>

          </div>

          <div className="mt-8 flex flex-wrap gap-4">

            <button
              type="button"
              onClick={getLocation}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white"
            >
              <MapPinned size={20} />

              Use My Location

            </button>

            {formData.location && (
              <div className="rounded-xl bg-green-100 px-5 py-4 text-green-700">
                📍 {formData.location}
              </div>
            )}

          </div>

          <button
            type="submit"
            className="mt-10 flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 py-5 text-lg font-bold text-white transition hover:bg-red-700"
          >
            <Send size={22} />

            Submit Report

          </button>

          <div className="mt-8 flex items-center gap-3 rounded-xl bg-yellow-50 p-5">

            <AlertTriangle className="text-yellow-600" />

            <p className="text-yellow-700">
              False reports may delay emergency response.
              Please submit accurate information only.
            </p>

          </div>

        </form>

      </div>
    </section>
  );
}

export default ReportIncident;