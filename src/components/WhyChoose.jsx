import ChooseCart from "./ChooseCart";
import { FEATURES } from "../data/features";

function WhyChoose() {
  return (
    <section className="py-16 sm:py-[72px]">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="max-w-[640px] mb-10">
          <h2 className="font-display font-semibold text-[28px] sm:text-4xl">Why Choose Blogify?</h2>
          <p className="mt-2.5 text-muted leading-relaxed">
            Built with modern technologies and best practices to provide the best blogging experience.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <ChooseCart key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
