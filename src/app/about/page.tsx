import { Metadata } from "next";
import { Shield, Globe, Award, Users, Factory, TrendingUp } from "lucide-react";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "About Us — Batum Technology",
  description:
    "Learn about Batum Technology, a leading manufacturer of smart access control and parking management solutions trusted worldwide.",
};

const milestones = [
  { year: "2008", event: "Founded in Guangdong, China with focus on parking barrier technology" },
  { year: "2012", event: "Expanded product line to include LPR cameras and parking management systems" },
  { year: "2016", event: "Achieved ISO 9001:2015 certification and CE marking for European markets" },
  { year: "2019", event: "Launched AI-powered license plate recognition platform with 99.8% accuracy" },
  { year: "2022", event: "Surpassed 10,000 project milestone with clients in 50+ countries" },
  { year: "2024", event: "Introduced next-generation IoT-integrated smart parking ecosystem" },
];

const certifications = [
  "ISO 9001:2015 Quality Management",
  "CE Marking (European Conformity)",
  "FCC Certification (USA)",
  "RoHS Compliance",
  "PAS 68 Anti-Ram Certification",
  "IP67 Weatherproof Rating",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero */}
      <section className="bg-hero-gradient relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-grid-pattern opacity-20"
          style={{ backgroundSize: "40px 40px" }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6">
            <Users className="h-4 w-4" />
            About Batum Technology
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Engineering Smarter Access
            <span className="block text-blue-300">Since 2008</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            We are a specialized manufacturer and solution provider for intelligent access
            control and parking management systems, serving thousands of clients across
            commercial, residential, and industrial sectors worldwide.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Globe, value: "50+", label: "Countries" },
              { icon: Factory, value: "10,000+", label: "Projects Completed" },
              { icon: Users, value: "200+", label: "Team Members" },
              { icon: TrendingUp, value: "15+", label: "Years Experience" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-blue-50 border border-blue-100 mb-3">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
                <div className="text-sm text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in 2008 in Guangdong, China, Batum Technology began as a focused
                manufacturer of parking barrier systems. Our founders, experienced engineers
                from the security and automation industries, recognized the growing need for
                reliable, intelligent access control solutions in rapidly developing urban environments.
              </p>
              <p>
                Over the years, we expanded our expertise to encompass the complete access
                control ecosystem — from individual products like retractable bollards and
                LPR cameras to fully integrated parking management platforms powered by
                artificial intelligence.
              </p>
              <p>
                Today, Batum Technology exports to over 50 countries and maintains partnerships
                with system integrators, real estate developers, government agencies, and
                infrastructure operators worldwide. Our products protect millions of parking
                spaces and access points daily.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Journey</h2>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-blue-100" />
              <div className="space-y-8">
                {milestones.map(({ year, event }) => (
                  <div key={year} className="flex gap-6 items-start">
                    <div className="relative flex-shrink-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-sm">
                        {year}
                      </div>
                    </div>
                    <div className="pt-4">
                      <p className="text-gray-700">{event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-medium mb-3">
              <Award className="h-4 w-4" />
              Quality & Compliance
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Certifications & Standards</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
              >
                <Shield className="h-8 w-8 text-blue-600 mb-2" />
                <span className="text-xs text-gray-600 font-medium leading-tight">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
