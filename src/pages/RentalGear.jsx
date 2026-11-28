import { ShieldCheck, FileText } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import SheetTable from "../components/SheetTable";
import CTASection from "../components/CTASection";
import Reveal from "../components/Reveal";
import { rentalGear, securityDeposits, rentalTerms, packingList } from "../data/rentalGear";

const gearColumns = [
  { key: "equipment", label: "Equipment" },
  { key: "spec", label: "Specification" },
  { key: "rent", label: "Rent / Day", align: "right", render: (r) => `₹${r.rent}` },
];

const depositColumns = [
  { key: "category", label: "Equipment Category" },
  { key: "deposit", label: "Suggested Deposit", align: "right" },
];

const packingColumns = [
  { key: "item", label: "Item" },
  { key: "note", label: "Note" },
];

export default function RentalGear() {
  return (
    <div>
      <div className="pt-40 pb-12 px-5 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <SectionHeading
              eyebrow="Gear Up"
              title="Rental Gear & Equipment"
              description="Don't want to buy gear for a single trek? Rent quality equipment by the day."
            />
          </Reveal>
          <Reveal delay={100}>
            <SheetTable columns={gearColumns} rows={rentalGear} />
          </Reveal>
        </div>
      </div>

      <div className="px-5 sm:px-8 pb-16">
        <div className="mx-auto max-w-5xl grid lg:grid-cols-2 gap-10">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-5">
              <ShieldCheck size={20} className="text-blue-600" />
              <h2 className="font-display text-2xl text-navy-900">Security Deposit (Refundable)</h2>
            </div>
            <SheetTable columns={depositColumns} rows={securityDeposits} />
          </Reveal>

          <Reveal delay={100}>
            <div className="flex items-center gap-2.5 mb-5">
              <FileText size={20} className="text-blue-600" />
              <h2 className="font-display text-2xl text-navy-900">Terms & Conditions</h2>
            </div>
            <ul className="space-y-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
              {rentalTerms.map((term) => (
                <li key={term} className="flex gap-3 text-[15px] text-black/80 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  {term}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {packingList.length > 0 && (
        <div className="px-5 sm:px-8 pb-20">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <h2 className="font-display text-2xl text-navy-900 mb-5">Things to Bring on the Trek</h2>
              <SheetTable columns={packingColumns} rows={packingList} />
            </Reveal>
          </div>
        </div>
      )}

      <CTASection
        title="Need Gear for Your Trek?"
        subtitle="Tell us your trek and dates, and we'll help you put together the right rental kit."
        cta="Enquire Now"
      />
    </div>
  );
}