import type { Treatment } from "@/lib/treatments";
import type { Doctor } from "@/lib/doctors";
import Link from "next/link";

interface TreatmentQuickFactsProps {
  treatment?: Treatment;
  doctor?: Doctor;
  treatmentName?: string;
  duration?: string;
  sessions?: string;
  anesthesia?: string;
  recovery?: string;
  successRate?: string;
  leadDoctor?: string;
}

export default function TreatmentQuickFacts({
  treatment,
  doctor,
  treatmentName,
  duration,
  sessions,
  anesthesia,
  recovery,
  leadDoctor,
}: TreatmentQuickFactsProps) {
  const isPediatric = treatment
    ? treatment.leadDoctor === "prem"
    : leadDoctor?.toLowerCase().includes("prem");

  const title = treatmentName || (treatment ? `⚡ Quick Facts: ${treatment.shortName} in Yelahanka` : "⚡ Quick Facts");
  const durationText = duration || treatment?.duration || "30–60 minutes";
  const visitsText = sessions || (treatment?.duration.toLowerCase().includes("single")
    ? "1 visit (in suitable cases) or 1–2 visits"
    : treatment?.slug === "dental-implants"
    ? "2–3 visits over 8–12 weeks"
    : treatment?.slug === "invisible-aligners" || treatment?.slug.includes("braces")
    ? "Periodic check-ins every 4–8 weeks"
    : "1–2 visits");

  const painText = anesthesia || (isPediatric
    ? "Child-friendly painless protocol / gentle topical numbing"
    : "Computerized painless local anaesthesia / comfortable");

  const recoveryText = recovery || treatment?.recovery || "Immediate to 24–48 hours mild sensitivity";

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10 shadow-xs">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>{title.startsWith("⚡") ? title : `⚡ Quick Facts: ${title} in Yelahanka`}</span>
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-700 border-collapse">
          <tbody>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900 w-1/3">
                Duration / Timeline
              </th>
              <td className="py-2.5">{durationText}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Number of visits
              </th>
              <td className="py-2.5">{visitsText}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Comfort &amp; Anaesthesia
              </th>
              <td className="py-2.5">{painText}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Recovery timeline
              </th>
              <td className="py-2.5">{recoveryText}</td>
            </tr>
            <tr className="border-b border-slate-200">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-gray-900">
                Lead Specialist
              </th>
              <td className="py-2.5 font-medium text-blue-700">
                {doctor ? (
                  <Link href={doctor.path} className="hover:underline">
                    {doctor.name} ({doctor.credentials})
                  </Link>
                ) : (
                  <span>{leadDoctor || "MDS Specialist Team"}</span>
                )}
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
