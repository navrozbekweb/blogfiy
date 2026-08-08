import Button from "./Button";
import { ArrowRightIcon, FeatherIcon } from "../assets/icons";

function HeroHome() {
  return (
    <section className="overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-14 items-center">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-primary mb-3">
            A quieter corner of the internet
          </p>
          <h1 className="font-display font-semibold text-[44px] sm:text-6xl lg:text-[72px] leading-[1.08] tracking-tight">
            Create, Read,
            <br />
            <span className="relative inline-block text-primary">
              <span className="absolute -left-[2%] bottom-0.5 w-[104%] h-[0.32em] bg-accent-tint rounded-[40%_60%_55%_45%/60%_40%_60%_40%] -z-10" />
              Inspire.
            </span>
          </h1>
          <p className="mt-6 text-lg leading-[1.65] text-ink-soft max-w-[46ch]">
            Discover stories written by amazing people. Share your knowledge and inspire others with your unique
            perspective.
          </p>
          <div className="mt-8 flex gap-3.5 flex-wrap">
            <Button to="/posts" variant="primary" icon={ArrowRightIcon}>
              Explore Posts
            </Button>
            <Button to="/" variant="ghost">
              Get Started
            </Button>
          </div>
        </div>

        <div className="relative order-first md:order-last max-w-[420px] md:max-w-none mx-auto md:mx-0 w-full">
          <div className="relative aspect-[4/3.1] rounded-[28px] p-8 sm:p-10 flex flex-col justify-center gap-4 shadow-hero bg-[linear-gradient(160deg,#4f3ff0_0%,#7a6bff_55%,#ff6b4a_130%)]">
            <div className="h-3.5 w-[78%] bg-white/85 rounded-full" />
            <div className="h-3.5 w-[55%] bg-white/85 rounded-full" />
            <FeatherIcon className="w-16 h-16 text-white/90 my-1" />
            <div className="h-3.5 w-[34%] bg-white/55 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroHome;
