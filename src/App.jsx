import React, { useState, useEffect } from 'react';
import {
  Shield,
  Lock,
  Mail,
  Zap,
  CheckCircle,
  AlertTriangle,
  Menu,
  X,
  ChevronRight,
  Globe,
  Server,
  Eye,
  FileWarning,
  ArrowRight,
} from 'lucide-react';

// --- Components ---

const Navbar = ({ mobileMenuOpen, setMobileMenuOpen }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.5)]">
          <Shield className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
          AegisMail
        </span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <a
          href="#features"
          className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
        >
          Platform
        </a>
        <a
          href="#demo"
          className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
        >
          Interactive Demo
        </a>
        <a
          href="#pricing"
          className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
        >
          Pricing
        </a>
        <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
          Book a Demo
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-white"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X /> : <Menu />}
      </button>
    </div>

    {/* Mobile Menu */}
    {mobileMenuOpen && (
      <div className="md:hidden absolute top-20 left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
        <a
          href="#features"
          className="text-lg text-gray-300 hover:text-purple-400"
        >
          Platform
        </a>
        <a href="#demo" className="text-lg text-gray-300 hover:text-purple-400">
          Interactive Demo
        </a>
        <a
          href="#pricing"
          className="text-lg text-gray-300 hover:text-purple-400"
        >
          Pricing
        </a>
        <button className="bg-purple-600 text-white px-5 py-3 rounded-lg text-center font-semibold hover:bg-purple-500">
          Get Started
        </button>
      </div>
    )}
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 px-6 overflow-hidden">
    {/* Background Gradients */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10" />
    <div className="absolute bottom-0 right-0 w-[800px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[100px] -z-10" />

    <div className="max-w-5xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-purple-300 mb-8 animate-fade-in-up hover:border-purple-500/50 transition-colors cursor-default">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
        </span>
        New: GPT-4o Powered Phishing Detection
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 leading-tight">
        Email Security for the <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-400 animate-gradient-x">
          AI Era.
        </span>
      </h1>

      <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        Stop sophisticated phishing, BEC, and data exfiltration that legacy
        gateways miss. Integrates with Microsoft 365 & Google Workspace in
        minutes via API.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="w-full sm:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:-translate-y-1">
          Start Free Trial <ChevronRight className="w-5 h-5" />
        </button>
        <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-purple-500/30 rounded-lg font-semibold text-lg transition-all">
          View Documentation
        </button>
      </div>

      <div className="mt-12 flex items-center justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
        <span className="text-xl font-bold text-white flex items-center gap-2">
          <Globe className="w-5 h-5" /> GlobalCorp
        </span>
        <span className="text-xl font-bold text-white flex items-center gap-2">
          <Server className="w-5 h-5" /> TechFlow
        </span>
        <span className="text-xl font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5" /> BoltSystems
        </span>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <div
    className={`p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 group`}
  >
    <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-purple-900/50">
      <Icon className="text-purple-400 w-6 h-6 group-hover:text-purple-300" />
    </div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </div>
);

const BentoGrid = () => (
  <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Protection beyond the perimeter
      </h2>
      <p className="text-gray-400 text-lg">
        Our AI engine analyzes context, not just signatures.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Large Card */}
      <div className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/10 relative overflow-hidden group hover:border-purple-500/30 transition-all">
        <div className="relative z-10">
          <div className="w-14 h-14 bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Eye className="text-purple-400 w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">
            Context-Aware NLP Analysis
          </h3>
          <p className="text-gray-400 max-w-md">
            Aegis doesn't just look for bad links. It reads the email like a
            human would, understanding urgency, financial requests, and tone
            anomalies to stop BEC (Business Email Compromise).
          </p>
        </div>
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] group-hover:bg-purple-600/30 transition-all" />
      </div>

      {/* Tall Card */}
      <div className="md:row-span-2 p-8 rounded-3xl bg-black border border-white/10 flex flex-col justify-between group hover:border-purple-500/30 transition-colors relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-14 h-14 bg-green-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Lock className="text-green-400 w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Smart DLP</h3>
          <p className="text-gray-400 mb-6">
            Prevent sensitive data leakage. Our engine auto-redacts PII, API
            keys, and credit card numbers in outbound mail.
          </p>
        </div>

        {/* Mock DLP Visual */}
        <div className="relative z-10 bg-gray-900 rounded-lg p-4 border border-white/5 font-mono text-xs text-gray-500 group-hover:border-purple-500/20 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span>Subject: Project X Keys</span>
            <span className="text-red-400">Blocked</span>
          </div>
          <div className="p-2 bg-red-900/20 rounded border border-red-500/20 text-red-300">
            API_KEY: sk_live_...
          </div>
        </div>

        {/* Subtle gradient for tall card */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-transparent to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>

      {/* Small Card 1 */}
      <FeatureCard
        icon={Zap}
        title="Zero-Second Setup"
        description="Connects via API in minutes. No MX record changes. No email downtime."
      />

      {/* Small Card 2 */}
      <FeatureCard
        icon={FileWarning}
        title="Vendor Risk"
        description="Detects compromised vendor accounts sending invoices or malware."
      />
    </div>
  </section>
);

// --- Interactive Email Scanner Component ---
const EmailScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null); // 'safe' | 'danger'
  const [progress, setProgress] = useState(0);

  const scanEmail = () => {
    setScanning(true);
    setResult(null);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);
          setResult('danger');
          return 100;
        }
        return prev + 2;
      });
    }, 30);
  };

  return (
    <section id="demo" className="py-20 bg-gray-900/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">
            See the engine in action
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Traditional filters miss social engineering because there's no
            malicious link. Aegis detects the <strong>intent</strong>.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <CheckCircle className="text-purple-500 w-6 h-6 mt-1 shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Semantic Analysis</h4>
                <p className="text-sm text-gray-500">
                  Understands "Change payroll account" implies high risk.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="text-purple-500 w-6 h-6 mt-1 shrink-0" />
              <div>
                <h4 className="text-white font-semibold">
                  Relationship Mapping
                </h4>
                <p className="text-sm text-gray-500">
                  Knows this CEO never emails this Junior Dev directly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* The Mock App Interface */}
        <div className="relative">
          <div className="bg-[#0a0a0a] rounded-xl border border-white/10 shadow-2xl overflow-hidden relative z-10">
            {/* Header */}
            <div className="bg-[#1a1a1a] p-4 border-b border-white/5 flex justify-between items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
              </div>
              <div className="text-gray-500 text-xs font-mono">
                Message Analysis Preview
              </div>
            </div>

            {/* Email Content */}
            <div className="p-6 font-sans">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-white font-bold text-lg">
                    Urgent: Wire Transfer Request
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">
                    From: CEO &lt;ceo-real-email@gmail.com&gt;
                  </p>
                </div>
                <span className="text-xs text-gray-500">10:42 AM</span>
              </div>

              <div className="text-gray-300 text-sm space-y-4 mb-6 leading-relaxed">
                <p>Hi John,</p>
                <p>
                  I'm in a meeting right now and can't talk, but I need you to
                  process a vendor payment immediately. It's crucial for the
                  deal we are closing today.
                </p>
                <p>Please wire $42,000 to the attached account details ASAP.</p>
                <p>Sent from my iPhone</p>
              </div>

              {/* Action Area */}
              <div className="border-t border-white/5 pt-4">
                {!scanning && !result && (
                  <button
                    onClick={scanEmail}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20"
                  >
                    <Zap className="w-4 h-4" /> Run Aegis AI Scan
                  </button>
                )}

                {scanning && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-purple-400 uppercase font-bold tracking-wider">
                      <span>Analyzing Intent...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 transition-all duration-75"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {result === 'danger' && (
                  <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle className="text-red-500 w-5 h-5" />
                      <span className="text-red-400 font-bold">
                        Threat Detected: Social Engineering
                      </span>
                    </div>
                    <ul className="text-sm text-red-200/70 space-y-1 list-disc list-inside">
                      <li>Urgency pattern detected ("immediately", "ASAP")</li>
                      <li>Financial request anomaly (unusual amount)</li>
                      <li>Mismatched sender domain (gmail.com vs corporate)</li>
                    </ul>
                    <button
                      onClick={() => setResult(null)}
                      className="mt-3 text-xs text-red-400 underline hover:text-red-300"
                    >
                      Reset Demo
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Decorative Elements behind mock */}
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 blur-2xl -z-10 rounded-xl" />
        </div>
      </div>
    </section>
  );
};

const Comparison = () => (
  <section className="py-20 px-6 max-w-5xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-white">
        Why legacy gateways fail
      </h2>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {/* Old Way */}
      <div className="p-8 rounded-2xl border border-white/10 bg-white/5 grayscale opacity-70 hover:opacity-100 transition-opacity">
        <div className="mb-6 flex items-center gap-3">
          <Server className="w-6 h-6 text-gray-400" />
          <h3 className="text-xl font-bold text-gray-300">
            Legacy Secure Gateways
          </h3>
        </div>
        <ul className="space-y-4">
          <li className="flex gap-3 text-gray-400">
            <X className="w-5 h-5 text-red-500 shrink-0" />
            Requires changing MX records (Complex)
          </li>
          <li className="flex gap-3 text-gray-400">
            <X className="w-5 h-5 text-red-500 shrink-0" />
            Rely on static blacklists & rules
          </li>
          <li className="flex gap-3 text-gray-400">
            <X className="w-5 h-5 text-red-500 shrink-0" />
            Blind to internal-to-internal threats
          </li>
          <li className="flex gap-3 text-gray-400">
            <X className="w-5 h-5 text-red-500 shrink-0" />
            Slow to update against new attacks
          </li>
        </ul>
      </div>

      {/* New Way */}
      <div className="p-8 rounded-2xl border border-purple-500/30 bg-purple-900/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/20 blur-[40px] group-hover:bg-purple-500/30 transition-colors" />

        <div className="mb-6 flex items-center gap-3">
          <Shield className="w-6 h-6 text-purple-400" />
          <h3 className="text-xl font-bold text-white">AegisMail API</h3>
        </div>
        <ul className="space-y-4">
          <li className="flex gap-3 text-gray-300">
            <CheckCircle className="w-5 h-5 text-purple-400 shrink-0" />
            Installs in 1 click via API (No MX change)
          </li>
          <li className="flex gap-3 text-gray-300">
            <CheckCircle className="w-5 h-5 text-purple-400 shrink-0" />
            AI learns unique user behavior patterns
          </li>
          <li className="flex gap-3 text-gray-300">
            <CheckCircle className="w-5 h-5 text-purple-400 shrink-0" />
            Scans internal, inbound, and outbound
          </li>
          <li className="flex gap-3 text-gray-300">
            <CheckCircle className="w-5 h-5 text-purple-400 shrink-0" />
            Stops zero-day attacks in milliseconds
          </li>
        </ul>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-white/10 bg-black pt-16 pb-8 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
      <div className="col-span-2 md:col-span-1">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center">
            <Shield className="text-white w-4 h-4" />
          </div>
          <span className="text-lg font-bold text-white">AegisMail</span>
        </div>
        <p className="text-gray-500 text-sm">
          Next-generation email security for the modern enterprise.
        </p>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-4">Product</h4>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Inbound Protection
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Outbound DLP
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Account Takeover
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              API Documentation
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-4">Company</h4>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              About Us
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Careers
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Trust Center
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-4">Compliance</h4>
        <div className="flex gap-2 text-gray-500">
          <div className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-[10px] text-center hover:border-purple-400 hover:text-purple-400 transition-colors cursor-default">
            SOC2
            <br />
            Type II
          </div>
          <div className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-[10px] text-center hover:border-purple-400 hover:text-purple-400 transition-colors cursor-default">
            ISO
            <br />
            27001
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
      <p>&copy; 2025 Aegis Security Inc. All rights reserved.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <a href="#" className="hover:text-white transition-colors">
          Privacy Policy
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Terms of Service
        </a>
      </div>
    </div>
  </footer>
);

// --- Main App ---

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll logic for anchor links
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const targetId = e.target.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
          setMobileMenuOpen(false);
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => link.addEventListener('click', handleAnchorClick));

    return () =>
      links.forEach((link) =>
        link.removeEventListener('click', handleAnchorClick)
      );
  }, []);

  return (
    <div className="bg-black min-h-screen text-slate-200 selection:bg-purple-500/30 font-sans">
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        <Hero />
        <BentoGrid />
        <EmailScanner />
        <Comparison />

        {/* CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 rounded-3xl p-12 text-center relative overflow-hidden shadow-2xl shadow-purple-900/40">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready to secure your workspace?
              </h2>
              <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
                Join 500+ companies using Aegis to protect their most sensitive
                communication channel. Get started in 5 minutes.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-4 bg-white text-purple-900 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg">
                  Get Started for Free
                </button>
                <button className="px-8 py-4 bg-purple-800 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors border border-purple-400/30 shadow-lg">
                  Talk to Sales
                </button>
              </div>
            </div>

            {/* Background pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
              <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] bg-purple-500 rounded-full blur-[120px]" />
              <div className="absolute bottom-[-50%] right-[-20%] w-[500px] h-[500px] bg-fuchsia-500 rounded-full blur-[120px]" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
