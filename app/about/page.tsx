import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link href="/landing" className="text-2xl font-black">
            ⏰ Shomoy
          </Link>
          <div className="flex gap-8 items-center">
            <Link href="/landing" className="text-sm font-medium hover:text-gray-600">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-gray-600 font-bold">
              About
            </Link>
            <a
              href="https://github.com/anikahassan25-wq/Shomoyy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium hover:text-gray-600"
            >
              GitHub
            </a>
            <Link
              href="/landing#get-started"
              className="bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-5 max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6">
            About Shomoy
          </h1>
          <p className="text-xl text-gray-600">
            The story behind your personal life secretary
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-5 max-w-4xl mx-auto">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-black mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe everyone deserves a simple, powerful way to organize their life.
              Too many task managers are bloated, complex, and require subscriptions. Shomoy
              is different—it's free, fast, and focuses on what actually matters: helping you
              remember and complete what's important.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-black mb-4">Why Shomoy?</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              The name "Shomoy" means "time" in Bengali. We chose it because time is precious,
              and Shomoy respects yours. Whether you're a student juggling classes, a professional
              managing projects, or someone keeping track of life's endless to-dos, Shomoy is here
              to help you stay organized without the noise.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-black mb-4">Built for Everyone</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Shomoy works for:
            </p>
            <ul className="space-y-3 text-lg text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎓</span>
                <span><strong>Students</strong> — Keep track of assignments, exams, and deadlines</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">💼</span>
                <span><strong>Professionals</strong> — Manage projects and stay on top of work</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">👥</span>
                <span><strong>Families</strong> — Organize household tasks and responsibilities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <span><strong>Everyone</strong> — Anyone who wants to remember what matters</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-black mb-4">Our Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: "🎯",
                  title: "Simple",
                  desc: "No overwhelming features. Just what you need to get organized.",
                },
                {
                  icon: "🔒",
                  title: "Private",
                  desc: "Your tasks stay on your device. We don't track or store anything.",
                },
                {
                  icon: "💰",
                  title: "Free",
                  desc: "No subscriptions, no premium tiers. Completely free, forever.",
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-black mb-4">What Makes Shomoy Different?</h2>
            <div className="space-y-4">
              {[
                {
                  title: "No Account Required",
                  desc: "Start using Shomoy immediately. No sign-up, no verification emails.",
                },
                {
                  title: "Works Offline",
                  desc: "Your tasks are saved locally in your browser. Use Shomoy anywhere, anytime.",
                },
                {
                  title: "Smart Sorting",
                  desc: "Organize by deadline, category, completion status, or creation date—whatever works for you.",
                },
                {
                  title: "Accessible Design",
                  desc: "Built with everyone in mind. Full keyboard navigation, screen reader support, and semantic HTML.",
                },
                {
                  title: "Open Source",
                  desc: "Shomoy is on GitHub. See the code, contribute, or build something new with it.",
                },
              ].map((item, idx) => (
                <div key={idx} className="border-b pb-4 last:border-b-0">
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 mt-8">
            <h2 className="text-2xl font-black mb-4">Get Started Today</h2>
            <p className="text-gray-600 mb-6">
              Ready to take control of your tasks? Shomoy is completely free and ready to use right now.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/landing#get-started"
                className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
              >
                Launch Shomoy Now
              </Link>
              <a
                href="https://github.com/anikahassan25-wq/Shomoyy"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black text-black px-6 py-3 rounded-xl font-bold hover:bg-black hover:text-white transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 px-5 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-black text-lg mb-4">⏰ Shomoy</h3>
              <p className="text-gray-600 text-sm">
                Your personal life secretary, keeping you organized.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/landing#get-started" className="hover:text-black">
                    Get Started
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-black">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a
                    href="https://github.com/anikahassan25-wq/Shomoyy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="mailto:anikahassan25@gmail.com" className="hover:text-black">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2026 Shomoy. Built with ❤️ for organization.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
