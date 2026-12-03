import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import type { Hero as HeroData } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

type Props = {
  hero: HeroData;
};

// CSS animation, not Framer Motion, so the fade-in starts as soon as the HTML
// arrives instead of waiting for hydration.
// Delays start at 0.4s on mobile and 1s from `md` up, 0.2s apart.
// Each fade lasts 0.5s on mobile and 0.3s from `md` up.
const fadeUp =
  "animate-fade-up [animation-duration:500ms] md:[animation-duration:300ms] motion-reduce:animate-none";

const Hero = ({ hero }: Props) => {
  return (
    <MaxWidthWrapper className="min-h-screen">
      <section className="flex flex-col justify-center items-start gap-6 max-w-[1000px] w-full">
        <p
          className={cn(
            fadeUp,
            "[animation-delay:400ms] md:[animation-delay:1000ms]",
            "font-fira text-foreground",
          )}
        >
          Hi, my name is
        </p>
        <div className="flex flex-col gap-1">
          <h1
            className={cn(
              fadeUp,
              "[animation-delay:600ms] md:[animation-delay:1200ms]",
              "text-primary-foreground text-4xl md:text-[80px] font-bold",
            )}
          >
            {hero.name}
          </h1>
          <h1
            className={cn(
              fadeUp,
              "[animation-delay:800ms] md:[animation-delay:1400ms]",
              "text-secondary-foreground text-[60px] font-bold hidden md:block",
            )}
          >
            {hero.title}
          </h1>
        </div>
        <p
          className={cn(
            fadeUp,
            "[animation-delay:1000ms] md:[animation-delay:1600ms]",
            "text-muted-foreground max-w-[600px]",
          )}
        >
          {hero.description}
        </p>
      </section>
    </MaxWidthWrapper>
  );
};

export default Hero;
