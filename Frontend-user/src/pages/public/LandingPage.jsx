import { Link } from 'react-router-dom';
import { ThemeToggle } from '../../../../packages/theme/src/index.js';
import Footer from '../../components/layout/Footer.jsx';

const features = [
  {
    icon: '🎯',
    title: 'Structured Assessments',
    desc: 'MCQ, output prediction, debugging, and coding challenges.',
  },
  {
    icon: '📊',
    title: 'Topic Breakdown',
    desc: 'Know exactly which JavaScript concepts you are strong or weak in.',
  },
  {
    icon: '🤖',
    title: 'AI Recommendations',
    desc: 'Personalized guidance on what to study next.',
  },
  {
    icon: '🏆',
    title: 'Skill Evidence',
    desc: 'Build a credible profile with assessment-backed proof.',
  },
];

const steps = [
  { step: '01', title: 'Register Free', desc: 'Create your account in under a minute.' },
  {
    step: '02',
    title: 'Take an Assessment',
    desc: 'Attempt a structured JavaScript skill assessment.',
  },
  {
    step: '03',
    title: 'Get Your Score',
    desc: 'See your score, strengths, and weak topics instantly.',
  },
  {
    step: '04',
    title: 'Improve & Reassess',
    desc: 'Follow your learning roadmap and prove your growth.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-inter">
      <nav className="bg-surface border-b border-outline sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <span className="font-grotesk font-bold text-xl">
            Prove<span className="text-primary">Path</span>
          </span>
          <div className="flex items-center gap-3">
            <ThemeToggle compact />
            <Link
              to="/login"
              className="text-on-surface-secondary hover:text-on-surface text-sm transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-primary text-on-primary font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-primary text-sm font-semibold mb-6">
          🚀 Beta Launch — Free for Students
        </div>
        <h1 className="font-grotesk font-bold text-5xl sm:text-6xl text-on-surface mb-6 leading-tight">
          Don&apos;t Just Claim Skills.
          <br />
          <span className="text-primary">Prove Them.</span>
        </h1>
        <p className="text-on-surface-secondary text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          ProvePath helps students measure their actual JavaScript proficiency, identify weak areas,
          and build credible evidence of what they can really do.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/register"
            className="bg-primary text-on-primary font-grotesk font-bold text-lg px-8 py-4 rounded-xl hover:bg-primary-hover transition-colors"
          >
            Take Your First Assessment →
          </Link>
          <Link
            to="/login"
            className="bg-surface border border-outline text-on-surface font-grotesk font-semibold text-lg px-8 py-4 rounded-xl hover:bg-[#1f2d26] transition-colors"
          >
            Sign In
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-grotesk font-bold text-3xl text-center text-on-surface mb-12">
          Why ProvePath?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-surface border border-outline rounded-xl p-6 hover:border-primary/40 transition-colors"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-grotesk font-semibold text-on-surface mb-2">{f.title}</h3>
              <p className="text-on-surface-secondary text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-grotesk font-bold text-3xl text-center text-on-surface mb-12">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="font-grotesk font-bold text-5xl text-primary/20 mb-3">{s.step}</div>
              <h3 className="font-grotesk font-semibold text-on-surface mb-2">{s.title}</h3>
              <p className="text-on-surface-secondary text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-surface border border-outline rounded-2xl p-12">
          <h2 className="font-grotesk font-bold text-4xl text-on-surface mb-4">
            Ready to Prove Your Skills?
          </h2>
          <p className="text-on-surface-secondary mb-8 text-lg">
            Join ProvePath for free. No credit card required.
          </p>
          <Link
            to="/register"
            className="bg-primary text-on-primary font-grotesk font-bold text-lg px-8 py-4 rounded-xl hover:bg-primary-hover transition-colors inline-block"
          >
            Start for Free →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
