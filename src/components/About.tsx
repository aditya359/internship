import React from 'react';
import { Sparkles, Eye, Cpu, Users, TrendingUp, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="bg-white rounded-xl shadow-lg p-8 w-full max-w-6xl space-y-8">
      {/* Header */}
      <div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
          <Sparkles className="w-3.5 h-3.5" /> Future-ready ERP
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">About SimplerTechnologies</h2>
        <p className="mt-2 text-gray-700 text-lg">
          Our mission is to make ERP simpler, smarter, and infinitely scalable. We empower brands with
          real-time visibility, AI-driven analytics, and automation that eliminates manual work.
        </p>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Innovation', desc: 'Modern, modular architecture that adapts with you.', icon: Cpu },
          { title: 'Transparency', desc: 'Clear pricing and crystal-clear reporting.', icon: Eye },
          { title: 'Efficiency', desc: 'Automations that save hours and reduce errors.', icon: TrendingUp },
          { title: 'Customer Success', desc: 'We’re partners, not just a vendor.', icon: Users },
        ].map(({title, desc, icon:Icon}) => (
          <div key={title} className="p-5 rounded-lg border hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-indigo-600" />
              <p className="font-semibold text-gray-900">{title}</p>
            </div>
            <p className="text-sm text-gray-600 mt-1">{desc}</p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{k:'99.95%', v:'Uptime'}, {k:'<2 min', v:'Deploys'}, {k:'40%', v:'Ops Cost Saved'}, {k:'50+', v:'Integrations'}].map(({k,v}) => (
          <div key={v} className="rounded-lg border p-4 bg-gradient-to-br from-gray-50 to-white">
            <p className="text-2xl font-bold text-gray-900">{k}</p>
            <p className="text-xs text-gray-600">{v}</p>
          </div>
        ))}
      </div>

      {/* Roadmap / Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border p-6">
          <p className="font-semibold text-gray-900 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-green-600" /> Compliance-first</p>
          <p className="text-sm text-gray-600 mt-2">Built-in GDPR, SOC 2, and ISO guardrails so you can scale confidently.</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Automated audit trails</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Role-based access control</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Data residency options</li>
          </ul>
        </div>
        <div className="rounded-lg border p-6">
          <p className="font-semibold text-gray-900 flex items-center gap-2"><Clock className="w-4 h-4 text-indigo-600" /> What’s next</p>
          <p className="text-sm text-gray-600 mt-2">Our 6-month roadmap focuses on deeper AI and more automations.</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600" /> Predictive inventory planning</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600" /> AI-powered pricing recommendations</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600" /> CRM intent scoring</li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-xl border p-6 bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-gray-900">Ready to simplify operations?</p>
          <p className="text-sm text-gray-700">See how SimplerTechnologies can fit your stack in under 30 minutes.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Get Started</button>
          <button className="px-4 py-2 rounded-lg border hover:bg-white/60">Talk to Sales</button>
        </div>
      </div>
    </section>
  );
};

export default About;
