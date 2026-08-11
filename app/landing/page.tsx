import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black">
            ⏰ Shomoy
          </Link>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-sm font-medium hover:text-gray-600">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-gray-600">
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
              href="/#get-started"
              className="bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-5 max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6">
            Your Personal Life Secretary
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Shomoy helps you organize, prioritize, and never forget what matters.
            Manage tasks, set deadlines, and stay on top of your life.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/#get-started"
              className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
            >
              Start Free
            </Link>
            <a
              href="https://github.com/anikahassan25-wq/Shomoyy"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black text-black px-8 py-3 rounded-xl font-bold hover:bg-black hover:text-white transition-colors"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-16 rounded-3xl bg-gradient-to-b from-gray-50 to-gray-100 p-8 border border-gray-200">
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-black"></div>
              <div className="flex-1 h-3 bg-gray-200 rounded"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-gray-200"></div>
              <div className="flex-1 h-3 bg-gray-200 rounded"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-gray-200"></div>
              <div className="flex-1 h-3 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-5 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16">
            Everything you need to stay organized
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "✏️",
                title: "Create & Edit Tasks",
                desc: "Add tasks with titles, deadlines, categories, and detailed notes. Edit anytime to keep things updated.",
              },
              {
                icon: "📊",
                title: "Smart Sorting",
                desc: "Organize tasks by deadline, category, completion status, or creation date. Find what you need instantly.",
              },
              {
                icon: "🎯",
                title: "Priority Overview",
                desc: "See at a glance: overdue tasks, today's tasks, and upcoming deadlines with color-coded urgency.",
              },
              {
                icon: "🔍",
                title: "Powerful Search",
                desc: "Search tasks by title or notes. Filter by category to focus on specific areas of your life.",
              },
              {
                icon: "💾",
                title: "Auto-Save",
                desc: "Your tasks are automatically saved to your browser. No data loss, no sync issues.",
              },
              {
                icon: "♿",
                title: "Accessible Design",
                desc: "Built with accessibility in mind. Keyboard navigation, screen reader support, and semantic HTML.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "100%", label: "Free Forever" },
              { number: "∞", label: "Unlimited Tasks" },
              { number: "🔒", label: "Private & Secure" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-black mb-2">{stat.number}</div>
                <p className="text-gray-600 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section id="get-started" className="py-20 px-5 bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-6">Ready to get organized?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Shomoy is free and works right in your browser. No sign-up, no payments, no hassle.
          </p>
          <a
            href="https://anikahassan25-wq-shomoyy.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors"
          >
            Launch Shomoy Now →
          </a>
          <p className="text-sm text-gray-500 mt-4">
            No credit card required • Works offline • Always free
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 px-5">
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
                  <Link href="/#get-started" className="hover:text-black">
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
