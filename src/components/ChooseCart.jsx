import { BoltIcon, ShieldIcon, GearIcon } from "../assets/icons";

const ICONS = { bolt: BoltIcon, shield: ShieldIcon, gear: GearIcon };

function ChooseCart({ icon, title, description }) {
  const Icon = ICONS[icon];
  return (
    <article className="bg-white border border-line rounded-2xl p-8 transition hover:-translate-y-1 hover:shadow-card">
      <div className="w-12 h-12 rounded-xl bg-primary-tint text-primary flex items-center justify-center mb-5">
        {Icon && <Icon className="w-5 h-5" />}
      </div>
      <h3 className="text-xl font-semibold mb-2.5">{title}</h3>
      <p className="text-muted leading-relaxed text-[15px]">{description}</p>
    </article>
  );
}

export default ChooseCart;
