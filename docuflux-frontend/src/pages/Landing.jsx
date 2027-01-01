import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, Mic, Database, Lock, Shield, Smartphone, Fingerprint,
  Heart, ArrowRight, AlertTriangle, Clock, Eye, TrendingUp, FileText,
  Check, Brain, Stethoscope, ChevronDown, Users, Zap, Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ── Crisis Ticker ─────────────────────────────────────────────────────── */
const HEADLINES = [
  '⚠️  Doctors spend 3.5 hrs on paperwork for every 1 hr with patients',
  '💊  1.5 million patients harmed by prescription errors annually',
  '🔓  45 million healthcare records breached in 2023 alone',
  '📁  60% of medical records in India still exist only on paper',
  '🏥  Administrative burden is now the #1 cause of physician burnout',
  '⏱️  An average consultation note takes 16 minutes to type manually',
];
function CrisisTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % HEADLINES.length), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="overflow-hidden bg-red-50 border border-red-200 rounded-xl px-6 py-3 max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.p key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35 }}
          className="text-red-700 text-sm font-semibold text-center"
        >{HEADLINES[i]}</motion.p>
      </AnimatePresence>
    </div>
  );
}

/* ── Problem Card ──────────────────────────────────────────────────────── */
const ProblemCard = ({ icon: Icon, stat, statLabel, title, description, iconColor, iconBg }) => (
  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md p-6 transition-all duration-300 group">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${iconBg} ${iconColor}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="text-3xl font-black text-slate-900 mb-0.5">{stat}</div>
    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">{statLabel}</div>
    <h3 className="text-slate-900 font-bold text-sm mb-1.5">{title}</h3>
    <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
  </div>
);

/* ── Feature Card (original) ──────────────────────────────────────────── */
const FeatureCard = ({ icon, title, desc, color, bg }) => (
  <div className="medical-card group border-none shadow-none bg-transparent hover:bg-white hover:shadow-2xl hover:shadow-indigo-100/30">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${bg} ${color} group-hover:scale-110 transition-transform duration-500`}>
      {icon}
    </div>
    <h3 className="text-xl font-black text-slate-900 mb-4 uppercase italic tracking-tighter">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
  </div>
);

/* ── Step Item (original) ─────────────────────────────────────────────── */
const StepItem = ({ num, title, desc }) => (
  <div className="flex items-start gap-8 group">
    <span className="text-5xl font-black text-slate-100 mt-[-4px] group-hover:text-indigo-100 transition-colors">{num}</span>
    <div>
      <h3 className="text-xl font-extrabold text-slate-900 mb-2 uppercase tracking-tight">{title}</h3>
      <p className="text-slate-500 font-medium leading-relaxed max-w-sm">{desc}</p>
    </div>
  </div>
);

/* ── Main ─────────────────────────────────────────────────────────────── */
const Landing = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* ── NAVBAR (original) ─────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-sm' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">Docu<span className="text-indigo-600">FLUX</span></span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/login')} className="text-slate-500 hover:text-slate-900 text-sm font-bold uppercase tracking-widest transition-colors px-4 py-2">
              Port Access
            </button>
            <button onClick={() => navigate('/signup')} className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-6 py-2.5 rounded-xl transition-all duration-200">
              Join Network
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO (original style, new copy) ───────────────────────────── */}
      <section className="pt-40 pb-20 px-6 text-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.06),transparent_70%)]" />
        <div className="max-w-4xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-[0.3em] mb-8">
            <Zap className="w-3.5 h-3.5" />
            Intelligent Clinical Infrastructure
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-2">
            DOCUMENTATION
          </motion.h1>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black leading-none tracking-tighter italic bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent mb-8">
            REDEFINED.
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.35 }}
            className="text-slate-600 text-lg font-medium max-w-xl mx-auto mb-6 leading-relaxed">
            DocuFlux transforms clinical voice into structured intelligence.<br />
            Automated scribing with a zero-trust, patient-first privacy layer.
          </motion.p>

          {/* Crisis Ticker — injected into hero */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-10">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Today's Reality</p>
            <CrisisTicker />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/signup')}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 hover:shadow-xl hover:shadow-indigo-200 group">
              Initialize for Doctors
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => navigate('/login')}
              className="text-slate-700 hover:text-slate-900 font-bold px-8 py-4 rounded-2xl border border-slate-200 hover:border-slate-300 transition-all duration-200 bg-white hover:bg-slate-50">
              Patient Portal Login
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── THE PROBLEM ── new section, same white theme ───────────────── */}
      <section className="py-24 px-6 bg-slate-50/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-red-600 text-xs font-black uppercase tracking-[0.25em] mb-5">
              <AlertTriangle className="w-3.5 h-3.5" />
              The Problem We Are Solving
            </div>
            <h2 className="text-5xl font-black text-slate-900 leading-tight tracking-tighter mb-4">
              THE HEALTHCARE SYSTEM<br />
              <span className="text-red-500 italic">IS QUIETLY BREAKING.</span>
            </h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto text-base leading-relaxed">
              Doctors buried in paperwork. Patients with zero data control. Prescriptions misread. Records lost.
              These aren't edge cases — they're the daily reality of modern medicine.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
            {[
              { val: '35%',  label: 'physician time wasted on admin',       color: 'text-red-500' },
              { val: '1.5M', label: 'patients harmed by Rx errors per year', color: 'text-orange-500' },
              { val: '45M',  label: 'records breached in 2023',              color: 'text-red-600' },
              { val: '60%',  label: 'Indian records still on paper',         color: 'text-amber-500' },
            ].map(({ val, label, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
                <div className={`text-4xl font-black ${color} mb-1`}>{val}</div>
                <div className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{label}</div>
              </div>
            ))}
          </div>

          {/* Problem cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <ProblemCard icon={Clock}         iconColor="text-red-600"    iconBg="bg-red-50"    stat="3.5 hrs"  statLabel="per 1hr of patient care"    title="The Documentation Burden"   description="For every hour a doctor spends with patients, they spend 3.5 hours typing into outdated EHR systems. Time stolen directly from healing." />
            <ProblemCard icon={FileText}      iconColor="text-orange-600" iconBg="bg-orange-50" stat="16 min"   statLabel="per consultation note"       title="The Paperwork Trap"         description="One consultation note takes 16 minutes to type manually — often done after clinic hours, driving the global physician burnout epidemic." />
            <ProblemCard icon={Eye}           iconColor="text-rose-600"   iconBg="bg-rose-50"   stat="0 ctrl"  statLabel="patient has over their data"  title="The Privacy Paradox"        description="Once you see a doctor, your entire chart is open to every provider in the system. Your psychiatrist's notes are readable by your dentist." />
            <ProblemCard icon={AlertTriangle} iconColor="text-red-700"    iconBg="bg-red-50"    stat="1.5M"    statLabel="preventable ADEs yearly"      title="The Prescription Crisis"    description="Illegible handwritten prescriptions cause 1.5 million adverse drug events annually — misread names, wrong dosages, missed allergies." />
            <ProblemCard icon={Database}      iconColor="text-amber-600"  iconBg="bg-amber-50"  stat="60%"     statLabel="records only on paper"        title="The Data Fragmentation"     description="Patients in India carry their entire medical history in a plastic bag — lost to floods, fires, or simply misplaced before an emergency." />
            <ProblemCard icon={TrendingUp}    iconColor="text-rose-700"   iconBg="bg-rose-50"   stat="#1"      statLabel="cause of physician burnout"   title="The Burnout Epidemic"       description="Administrative overload is now the leading driver of physicians leaving medicine — not difficult cases, but impossible paperwork loads." />
          </div>
        </div>
      </section>

      {/* ── SOLUTION REVEAL ── same indigo style as original ──────────── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-[0.25em] mb-5">
              <Zap className="w-3.5 h-3.5" />
              Our Answer
            </div>
            <h2 className="text-5xl font-black text-slate-900 leading-tight tracking-tighter mb-4">
              DOCUMENTATION<br />
              <span className="text-indigo-600 italic">REDEFINED.</span>
            </h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto text-base leading-relaxed">
              DocuFlux AI listens. Structures. Protects. Doctors speak naturally, patients stay sovereign — the system does the heavy lifting.
            </p>
          </div>

          {/* Solution cards — same card style as problem section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            <div className="bg-indigo-600 rounded-3xl p-6 text-white">
              <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <div className="text-3xl font-black mb-0.5">0 min</div>
              <div className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest mb-3">typing time for doctors</div>
              <h3 className="font-black text-sm mb-1.5">Ambient AI Scribe</h3>
              <p className="text-indigo-100 text-xs leading-relaxed">Speak naturally during consultation. Gemini 2.0 Flash generates ICD-10 diagnosis, exact Rx matrix (mg/route/timing), lab orders, and red flags — instantly.</p>
            </div>
            <div className="bg-white rounded-3xl border border-indigo-100 shadow-md p-6">
              <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                <Fingerprint className="w-5 h-5 text-teal-600" />
              </div>
              <div className="text-3xl font-black text-slate-900 mb-0.5">5 fields</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">granular consent toggles</div>
              <h3 className="font-bold text-slate-900 text-sm mb-1.5">Zero-Trust Consent Vault</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Patients toggle individual permissions — Diagnosis, Medicines, Scans, History. Backend physically strips unauthorized data before it leaves the server.</p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-rose-600" />
              </div>
              <div className="text-3xl font-black text-slate-900 mb-0.5">#29c477</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">anonymous patient ID</div>
              <h3 className="font-bold text-slate-900 text-sm mb-1.5">Anonymous Identity Layer</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Patients are identified by a 6-char cryptographic short ID. Doctors request access by this ID — never by Aadhaar or phone. Real identity stays protected.</p>
            </div>
          </div>

          {/* What gets generated — illustrated list */}
          <div className="bg-slate-50 rounded-3xl border border-slate-100 p-10 mb-16">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic mb-8 text-center">What DocuFlux generates from a single consultation</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { icon: Brain,       color: 'text-indigo-600', bg: 'bg-indigo-50', title: 'ICD-10 Diagnosis',        desc: 'Standardized diagnostic codes — e.g., I10 Hypertension, K21.9 GERD' },
                { icon: FileText,    color: 'text-teal-600',   bg: 'bg-teal-50',   title: 'Prescription Matrix',     desc: 'Drug name, exact mg strength, route, BD/TDS/OD frequency, duration, food timing' },
                { icon: Database,    color: 'text-blue-600',   bg: 'bg-blue-50',   title: 'Lab Orders',              desc: 'CBC, Lipid Panel, Serum Ferritin, ECG, Ultrasound — structured and printable' },
                { icon: AlertTriangle, color: 'text-red-600',  bg: 'bg-red-50',    title: 'Emergency Red Flags',     desc: 'Clinical deterioration signs that need immediate hospitalization — automatically detected' },
                { icon: Heart,       color: 'text-rose-600',   bg: 'bg-rose-50',   title: 'Dietary Advice',          desc: 'Lifestyle and nutritional recommendations tailored to the diagnosis' },
                { icon: Clock,       color: 'text-amber-600',  bg: 'bg-amber-50',  title: 'Follow-up Plan',          desc: 'Exact review timeline — "Review in 7 days" or "Urgent if symptoms worsen"' },
              ].map(({ icon: Icon, color, bg, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl ${bg} ${color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-sm">{title}</div>
                    <div className="text-slate-500 text-xs leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ORIGINAL: USP GRID ────────────────────────────────────────── */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard icon={<Mic className="w-6 h-6" />}        title="VitalScribe AI"   desc="Next-gen neural engine specialized in multi-speaker clinical dialogue."          color="text-indigo-600" bg="bg-indigo-50" />
            <FeatureCard icon={<Database className="w-6 h-6" />}   title="Structured Logic" desc="Automatic translation of voice to verified medical JSON structures."             color="text-teal-600"   bg="bg-teal-50" />
            <FeatureCard icon={<Lock className="w-6 h-6" />}       title="Zero-Trust Vault" desc="End-to-end field encryption controlled exclusively by the patient."             color="text-rose-600"   bg="bg-rose-50" />
            <FeatureCard icon={<Smartphone className="w-6 h-6" />} title="Omni-Channel"     desc="Access your medical footprint from any authorized node instantly."              color="text-amber-600"  bg="bg-amber-50" />
          </div>
        </div>
      </section>

      {/* ── ORIGINAL: STEPS + QUOTE ───────────────────────────────────── */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-5xl font-black text-slate-900 leading-tight mb-8">
              THE FUTURE OF <br />
              <span className="text-indigo-600">CLINICAL TRUST.</span>
            </h2>
            <div className="space-y-12">
              <StepItem num="01" title="Real-time Capture"    desc="The AI engine listens, filters environmental noise, and identifies medical intents." />
              <StepItem num="02" title="Schema Alignment"     desc="Data is mapped to specialized schemas: symptoms, diagnosis, and medication protocols." />
              <StepItem num="03" title="Consent Handshake"    desc="Patients authorize specific data nodes for doctors using their unique anonymous ID." />
            </div>
          </div>
          <div className="bg-indigo-600 rounded-[3.5rem] p-16 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <Heart className="w-20 h-20 mb-8 opacity-50 group-hover:scale-110 transition-transform duration-700" />
              <p className="text-3xl font-black leading-tight italic mb-8 uppercase tracking-tighter">
                "DocuFlux reduced my paperwork by 85%, allowing me to truly focus on the patient for the first time in years."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full border border-white/20 flex items-center justify-center font-bold">DR</div>
                <div>
                  <p className="font-bold">Dr. Sarah Chen</p>
                  <p className="text-xs text-indigo-200">Chief of Medicine, DFX Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ORIGINAL: FOOTER ─────────────────────────────────────────── */}
      <footer className="py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center"><Activity className="w-6 h-6" /></div>
            <span className="text-3xl font-black tracking-tighter uppercase italic">Docu<span className="text-indigo-500">Flux</span></span>
          </div>
          <p className="text-slate-500 font-medium mb-16 max-w-sm mx-auto">Digitizing the patient-doctor relationship with absolute privacy.</p>
          <div className="flex items-center justify-center gap-8 mb-20 text-xs font-black uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Nodes</a>
            <a href="#" className="hover:text-white transition">Protocols</a>
            <a href="#" className="hover:text-white transition">Security</a>
          </div>
          <p className="text-[10px] font-bold text-slate-700 uppercase tracking-[0.4em] mb-4">© 2026 DocuFlux Health Systems · HIPAA Simulation · SIH TA0068</p>
          <p className="text-[10px] font-black text-indigo-500/50 uppercase tracking-[0.2em] italic">Design and Developed by Mohsin, Wasif, Furqan, Arya, Tamanna</p>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
