import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <div className="pt-40 pb-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[0.85fr_1.15fr] gap-14">
        <ContactInfo />
        <div className="rounded-2xl border border-blue-100 bg-white p-7 sm:p-10">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
