import type { Treatment } from "@/lib/treatments";
import type { Doctor } from "@/lib/doctors";
import Link from "next/link";

interface TreatmentQuickFactsProps {
  treatment: Treatment;
  doctor: Doctor;
}

export default function TreatmentQuickFacts({
  treatment,
  doctor,
}: TreatmentQuickFactsProps) {
  const isSurgical = treatment.category.toLowerCase().includes("surgery") || treatment.category.toLowerCase().includes("implant");
  const isPediatric = treatment.leadDoctor === "prem";

  const painText = isPediatric
    ? "Child-friendly painless protocol / gentle topical numbing"
    : "Computerized painless local anaesthesia / comfortable";

  const visitCount = treatment.duration.toLowerCase().includes("single")
    ? "1 visit (in suitable cases) or 1–2 visits"
    : treatment.slug === "dental-implants"
    ? "2–3 visits over 8–12 weeks"
    : treatment.slug === "invisible-aligners" || treatment.slug.includes("braces")
    ? "Periodic check-ins every 4–8 weeks"
    : "1–2 visits";

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10 shadow-xs">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>⚡ Quick Facts: {treatment.shortName} in Yelahanka</span>
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-700 border-collapse">
          <tbody>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900 w-1/3">
                Duration per visit
              </th>
              <td className="py-2.5">{treatment.duration || "30–60 minutes"}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Number of visits
              </th>
              <td className="py-2.5">{visitCount}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Pain & Anaesthesia
              </th>
              <td className="py-2.5">{painText}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Recovery timeline
              </th>
              <td className="py-2.5">{treatment.recovery || "Immediate to 24–48 hours mild sensitivity"}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Lead Specialist
              </th>
              <td className="py-2.5 font-medium text-blue-700">
                <Link href={doctor.path} className="hover:underline">
                  {doctor.name} ({doctor.credentials})
                </Link>
              </td>
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Clinic Hours
              </th>
              <td className="py-2.5 font-medium text-emerald-700">
                Open 10:00 AM – 9:00 PM (Monday – Sunday, All 7 Days)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

