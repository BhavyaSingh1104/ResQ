import {
  Ambulance,
  Shield,
  Flame,
  PhoneCall,
  MapPinned,
} from "lucide-react";

const contacts = [
  {
    title: "Ambulance",
    number: "108",
    icon: <Ambulance size={36} />,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Police",
    number: "100",
    icon: <Shield size={36} />,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Fire Brigade",
    number: "101",
    icon: <Flame size={36} />,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Disaster Helpline",
    number: "1078",
    icon: <PhoneCall size={36} />,
    color: "bg-green-100 text-green-600",
  },
];

function EmergencyContacts() {
  return (
    <section className="bg-slate-100 py-24">
      <section id="contact" className="..."></section>
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-wider text-blue-600">
            QUICK HELP
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Emergency Contacts
          </h2>

          <p className="mt-5 text-slate-500">
            Reach emergency services instantly during disasters.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {contacts.map((contact) => (

            <div
              key={contact.number}
              className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >

              <div
                className={`inline-flex rounded-2xl p-4 ${contact.color}`}
              >
                {contact.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {contact.title}
              </h3>

              <p className="mt-2 text-slate-500">
                Emergency Number
              </p>

              <h2 className="mt-4 text-5xl font-extrabold text-blue-600">
                {contact.number}
              </h2>

              <button className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
                Call Now
              </button>

            </div>

          ))}

        </div>

        <div className="mt-16 rounded-3xl bg-blue-600 p-10 text-white">

          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            <div>

              <h2 className="text-3xl font-bold">
                Find Nearby Shelter
              </h2>

              <p className="mt-2 text-blue-100">
                Locate safe shelters around your current location.
              </p>

            </div>

            <button className="flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-600 transition hover:scale-105">

              <MapPinned />

              View Shelters

            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default EmergencyContacts;