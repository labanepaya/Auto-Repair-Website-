"use client";

import { Card } from "@/components/ui/card";
import { Wrench, Gauge, Settings, CircleDot } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Brake & Transmission Repair",
    description:
      "Expert brake system diagnostics and transmission services to ensure your safety and smooth driving experience.",
  },
  {
    icon: Gauge,
    title: "Engine Diagnostics",
    description:
      "Advanced computer diagnostics to identify and resolve engine issues quickly and accurately.",
  },
  {
    icon: Settings,
    title: "Routine Maintenance",
    description:
      "Comprehensive oil changes, filter replacements, and scheduled maintenance to keep your vehicle running optimally.",
  },
  {
    icon: CircleDot,
    title: "Tire Services",
    description:
      "Professional tire rotation, balancing, alignment, and replacement services for maximum performance.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[#0a1628] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0066CC]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#00D9FF]" />
              <span className="text-[#00D9FF] font-semibold uppercase tracking-wider text-sm">
                Our Services
              </span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#00D9FF]" />
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Expert Auto Care Solutions
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From routine maintenance to complex repairs, we provide comprehensive automotive
            services with precision and care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#2a3f5f] p-6 group hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.3)] hover:scale-105 cursor-pointer"
              >
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00D9FF]/20 to-[#0066CC]/20 rounded-lg flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,217,255,0.5)] transition-all duration-300">
                    <Icon className="h-8 w-8 text-[#00D9FF]" />
                  </div>
                  {/* Decorative corner */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#00D9FF]/30 group-hover:border-[#00D9FF] transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00D9FF] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>

                {/* Hover indicator */}
                <div className="mt-6 flex items-center text-[#00D9FF] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-semibold">Learn More</span>
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Need a custom service?</p>
          <button className="text-[#00D9FF] font-semibold hover:underline">
            Contact us for specialized repairs →
          </button>
        </div>
      </div>
    </section>
  );
}
