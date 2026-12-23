import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CTASection } from "@/components/sections/cta-section";
import { services } from "@/lib/data/services";
import { portfolioProjects } from "@/lib/data/portfolio";

export const metadata = {
  title: "femmyDigital | Custom Web Apps & SaaS MVP Development",
  description:
    "femmyDigital helps startups and founders turn ideas into modern web applications and SaaS MVPs. Full-stack development, e-commerce, payment integrations, and AI-powered solutions.",
  openGraph: {
    title: "femmyDigital | From Idea to Digital Product",
    description:
      "We help startups and founders build modern web applications and SaaS MVPs.",
    type: "website",
  },
};

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business goals, users, challenges, and product requirements before choosing a solution.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We define the scope, user experience, technical approach, and milestones needed to bring your product to life.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop your application with a focus on functionality, performance, maintainability, and responsive design.",
  },
  {
    number: "04",
    title: "Launch & Improve",
    description:
      "We test important user flows, prepare your product for launch, and discuss the next steps for improvement.",
  },
];

const capabilities = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "API Integrations",
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        {/* HERO: Clear offer, audience, and conversion path */}
        <HeroSection
          subheading="A Digital Product Development Agency"
          heading="From Idea to Digital Product."
          description="We help startups and founders turn ambitious ideas into modern web applications and SaaS MVPs. From product planning to full-stack engineering, femmyDigital helps you build the digital products your business needs."
          badges={[
            "Custom Web Applications",
            "SaaS MVP Development",
            "Full-Stack Engineering",
          ]}
          ctas={[
            {
              label: "Discuss Your Project",
              href: "/contact",
              variant: "primary",
            },
            {
              label: "Explore Our Work",
              href: "/portfolio",
              variant: "secondary",
            },
          ]}
        />

        {/* SERVICES: Focus on client needs */}
        <section id="services" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                What We Build
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Technology That Moves Your Business Forward
              </h2>

              <p className="mt-5 text-muted-foreground leading-relaxed">
                We partner with startups and growing businesses to build digital
                products that solve real problems, support business operations,
                and create better experiences for users.
              </p>
            </div>

            <ServicesGrid
              services={services}
              title="Our Services"
              description="Practical digital solutions designed around your business goals."
            />
          </div>
        </section>

        {/* PORTFOLIO: Evidence of capability */}
        <section id="work" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Selected Work
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Built With Purpose. Designed With Care.
              </h2>

              <p className="mt-5 text-muted-foreground leading-relaxed">
                Explore a selection of digital products and applications
                demonstrating our approach to design, engineering, and solving
                real-world problems.
              </p>
            </div>

            <FeaturedProjects
              projects={portfolioProjects.slice(0, 3)}
              title="Featured Projects"
              description="Explore the products, features, and engineering behind our work."
              showViewAll
            />
          </div>
        </section>

        {/* TECHNOLOGY: Demonstrate technical capability */}
        <section className="border-y border-border/60 py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Our Engineering Stack
              </p>

              <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
                Modern Technologies. Thoughtful Solutions.
              </h2>

              <p className="mt-4 text-muted-foreground">
                We choose technologies based on your product's requirements, not
                trends alone.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {capabilities.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS: Set expectations and build trust */}
        <section id="process" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                How We Work
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                A Clear Process From Start to Launch
              </h2>

              <p className="mt-5 text-muted-foreground leading-relaxed">
                Building a digital product should feel structured and
                collaborative. We keep the process transparent, with clear
                communication and agreed milestones.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-border/70 bg-card p-6"
                >
                  <span className="text-sm font-semibold text-primary">
                    {step.number}
                  </span>

                  <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA: One clear conversion goal */}
        <section className="pb-20 md:pb-28">
          <CTASection
            title="Have an Idea Worth Building?"
            description="Whether you're planning a SaaS MVP, a custom web application, or a digital product improvement, let's discuss your goals and find the right way forward."
            cta={{
              label: "Tell Us About Your Project",
              href: "/contact",
            }}
            secondaryCTA={{
              label: "Explore Our Portfolio",
              href: "/portfolio",
            }}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
