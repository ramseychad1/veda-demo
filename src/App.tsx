import {
  Hexagon,
  Sparkles,
  PenTool,
  Code,
  Rocket,
  Play,
} from "lucide-react";

function Navigation() {
  return (
    <nav className="flex items-center justify-between w-full h-[72px] px-[64px] bg-[var(--color-card)] border-b border-[var(--color-border)]">
      <div className="flex items-center gap-[32px]">
        <a href="#" className="flex items-center gap-[8px]">
          <Hexagon className="w-[28px] h-[28px] text-[var(--color-primary)]" />
          <span className="font-primary text-[22px] font-bold text-[var(--color-foreground)]">
            Veda
          </span>
        </a>
        <div className="flex items-center gap-[24px]">
          <a
            href="#features"
            className="font-primary text-[14px] font-medium text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors"
          >
            Features
          </a>
          <a
            href="#process"
            className="font-primary text-[14px] font-medium text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors"
          >
            Process
          </a>
          <a
            href="#about"
            className="font-primary text-[14px] font-medium text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors"
          >
            About
          </a>
        </div>
      </div>
      <div>
        <button className="font-primary text-[14px] font-medium bg-[var(--color-primary)] text-[var(--color-primary-foreground)] px-[16px] py-[10px] hover:opacity-90 transition-opacity cursor-pointer">
          Get Started
        </button>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="flex flex-col items-center gap-[40px] w-full px-[64px] py-[96px]">
      <div className="flex flex-col items-center gap-[24px] max-w-[800px]">
        <div className="flex items-center gap-[8px] px-[16px] py-[6px] rounded-full bg-[var(--color-muted)] border border-[var(--color-border)]">
          <Sparkles className="w-[14px] h-[14px] text-[var(--color-primary)]" />
          <span className="font-primary text-[12px] font-semibold text-[var(--color-foreground)]">
            Powered by AI
          </span>
        </div>
        <h1 className="font-primary text-[56px] font-bold text-[var(--color-foreground)] text-center leading-[1.1] max-w-[800px]">
          Build Websites with the Power of AI
        </h1>
        <p className="font-primary text-[18px] text-[var(--color-muted-foreground)] text-center leading-[1.6] max-w-[640px]">
          Watch how we transform ideas into pixel-perfect web experiences. This
          proof of concept demonstrates the future of web development — designed
          and built entirely with artificial intelligence.
        </p>
      </div>
      <div className="flex items-center gap-[16px]">
        <button className="font-primary text-[14px] font-medium bg-[var(--color-primary)] text-[var(--color-primary-foreground)] px-[24px] py-[16px] hover:opacity-90 transition-opacity cursor-pointer">
          See It in Action
        </button>
        <button className="font-primary text-[14px] font-medium text-[var(--color-foreground)] px-[24px] py-[16px] border border-[var(--color-input)] hover:bg-[var(--color-muted)] transition-colors cursor-pointer">
          Learn More
        </button>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  description: string;
}

function FeatureCard({ icon, iconBg, title, description }: FeatureCardProps) {
  return (
    <div className="flex-1 flex flex-col bg-[var(--color-card)] border border-[var(--color-border)] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col gap-[16px] p-[32px]">
        <div
          className={`flex items-center justify-center w-[48px] h-[48px] rounded-[12px] ${iconBg}`}
        >
          {icon}
        </div>
        <span className="font-primary text-[20px] font-semibold text-[var(--color-foreground)]">
          {title}
        </span>
      </div>
      <div className="px-[32px] pb-[32px]">
        <p className="font-primary text-[15px] text-[var(--color-muted-foreground)] leading-[1.6]">
          {description}
        </p>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="flex flex-col items-center gap-[48px] w-full px-[64px] py-[80px]">
      <div className="flex flex-col items-center gap-[16px] max-w-[600px]">
        <span className="font-secondary text-[12px] font-semibold text-[var(--color-primary)] tracking-[2px]">
          THE PROCESS
        </span>
        <h2 className="font-primary text-[36px] font-bold text-[var(--color-foreground)] text-center leading-[1.2]">
          From Concept to Code in Minutes
        </h2>
        <p className="font-primary text-[16px] text-[var(--color-muted-foreground)] text-center leading-[1.5] max-w-[500px]">
          Our AI-driven workflow handles every step of the web development
          process.
        </p>
      </div>
      <div className="flex gap-[24px] w-full">
        <FeatureCard
          icon={
            <PenTool className="w-[24px] h-[24px] text-[var(--color-primary-foreground)]" />
          }
          iconBg="bg-[var(--color-primary)]"
          title="Design"
          description="AI analyzes your requirements and generates a complete visual design system with components, layouts, and typography."
        />
        <FeatureCard
          icon={
            <Code className="w-[24px] h-[24px] text-[var(--color-secondary-foreground)]" />
          }
          iconBg="bg-[var(--color-secondary)]"
          title="Develop"
          description="Components are translated into clean, production-ready code using modern frameworks and best practices."
        />
        <FeatureCard
          icon={
            <Rocket className="w-[24px] h-[24px] text-[var(--color-foreground)]" />
          }
          iconBg="bg-[var(--color-accent)]"
          title="Deploy"
          description="Your website goes live instantly. Iterate on design and code in real-time with AI-assisted refinements."
        />
      </div>
    </section>
  );
}

interface StepProps {
  number: string;
  title: string;
  description: string;
}

function Step({ number, title, description }: StepProps) {
  return (
    <div className="flex-1 flex flex-col items-center gap-[16px]">
      <div className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[var(--color-primary)]">
        <span className="font-primary text-[16px] font-bold text-[var(--color-primary-foreground)]">
          {number}
        </span>
      </div>
      <span className="font-primary text-[18px] font-semibold text-[var(--color-foreground)] text-center">
        {title}
      </span>
      <p className="font-primary text-[14px] text-[var(--color-muted-foreground)] text-center leading-[1.6]">
        {description}
      </p>
    </div>
  );
}

function HowItWorksSection() {
  return (
    <section
      id="process"
      className="flex flex-col items-center gap-[48px] w-full px-[64px] py-[80px] bg-[var(--color-card)]"
    >
      <div className="flex flex-col items-center gap-[16px] max-w-[600px]">
        <span className="font-secondary text-[12px] font-semibold text-[var(--color-primary)] tracking-[2px]">
          HOW IT WORKS
        </span>
        <h2 className="font-primary text-[36px] font-bold text-[var(--color-foreground)] text-center leading-[1.2]">
          A Seamless AI Workflow
        </h2>
      </div>
      <div className="flex gap-[32px] w-full">
        <Step
          number="1"
          title="Describe"
          description="Tell the AI what you want to build. Share your vision, audience, and goals."
        />
        <Step
          number="2"
          title="Design"
          description="AI generates a complete design with layout, components, and a polished look."
        />
        <Step
          number="3"
          title="Build"
          description="Code is generated automatically — clean, semantic HTML, CSS, and JavaScript."
        />
        <Step
          number="4"
          title="Launch"
          description="Deploy your site instantly and iterate with AI-powered refinements in real time."
        />
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="about"
      className="flex flex-col items-center gap-[32px] w-full px-[64px] py-[96px] bg-[var(--color-primary)]"
    >
      <h2 className="font-primary text-[40px] font-bold text-[var(--color-primary-foreground)] text-center leading-[1.2] max-w-[700px]">
        Ready to See AI Build a Website?
      </h2>
      <p className="font-primary text-[18px] text-white/80 text-center leading-[1.6] max-w-[560px]">
        This is just the beginning. Explore what's possible when artificial
        intelligence meets web development.
      </p>
      <div className="flex items-center gap-[16px]">
        <button className="flex items-center gap-[8px] font-primary text-[15px] font-semibold bg-[var(--color-card)] text-[var(--color-primary)] px-[32px] py-[16px] hover:opacity-90 transition-opacity cursor-pointer">
          <Play className="w-[18px] h-[18px]" />
          Watch the Demo
        </button>
        <button className="font-primary text-[15px] font-semibold text-[var(--color-primary-foreground)] px-[32px] py-[16px] border border-white/40 hover:bg-white/10 transition-colors cursor-pointer">
          Contact Us
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex items-center justify-between w-full h-[72px] px-[64px] bg-[var(--color-card)] border-t border-[var(--color-border)]">
      <div className="flex items-center gap-[8px]">
        <Hexagon className="w-[20px] h-[20px] text-[var(--color-primary)]" />
        <span className="font-primary text-[16px] font-semibold text-[var(--color-foreground)]">
          Veda
        </span>
      </div>
      <span className="font-secondary text-[13px] text-[var(--color-muted-foreground)]">
        A proof of concept built entirely with AI
      </span>
      <span className="font-secondary text-[13px] text-[var(--color-muted-foreground)]">
        2025 Veda Demo
      </span>
    </footer>
  );
}

function App() {
  return (
    <div className="flex flex-col min-h-full bg-[var(--color-background)]">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
