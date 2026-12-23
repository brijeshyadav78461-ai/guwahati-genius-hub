import { motion } from "framer-motion";
import { Phone, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = ({ onBookDemo }: { onBookDemo: () => void }) => (
  <section className="relative overflow-hidden bg-hero-gradient">
    <div className="container relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-4 py-20 text-center md:min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full"
      >
        <span className="mb-6 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground">
          🎓 Admissions Open 2027–28
        </span>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
          Shape Your Future With the{" "}
          <span className="text-accent">Right Guidance</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          Structured academic learning, focused preparation and personalised
          guidance to help students move closer to their educational goals.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={onBookDemo}
            className="w-full gap-2 bg-accent px-8 py-6 text-base font-semibold text-accent-foreground shadow-lg hover:bg-accent/90 sm:w-auto"
          >
            <CalendarCheck className="h-5 w-5" />
            Book a Free Demo Class
          </Button>

          <a href="tel:+917099483837" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="w-full gap-2 border-2 border-primary-foreground bg-primary-foreground px-8 py-6 text-base font-semibold text-primary hover:bg-primary-foreground/90 sm:w-auto"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </Button>
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
