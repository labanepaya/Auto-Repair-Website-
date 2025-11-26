"use client";

import { Shield, Award, Users, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Certified Technicians",
    description: "ASE-certified professionals with years of experience",
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description: "12-month warranty on all parts and labor",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Transparent pricing and honest recommendations",
  },
  {
    icon: Clock,
    title: "Fast Service",
    description: "Same-day service available for most repairs",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0f1a2e] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(0,217,255,0.1) 35px, rgba(0,217,255,0.1) 70px)`
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-6">
              <div className="flex items-center space-x-2">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#00D9FF]" />
                <span className="text-[#00D9FF] font-semibold uppercase tracking-wider text-sm">
                  About Us
                </span>
              </div>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Your Trusted Auto Care Partner
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              With over 15 years of experience, AutoCare Pro has been the go-to destination for
              quality automotive services. Our state-of-the-art facility and expert technicians
              ensure your vehicle receives the best care possible.
            </p>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              We combine cutting-edge diagnostic technology with old-school craftsmanship to
              deliver reliable, efficient, and affordable auto repair services. Your satisfaction
              and safety are our top priorities.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-3xl font-bold text-[#00D9FF] mb-1">15+</div>
                <div className="text-sm text-gray-500">Years</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#00D9FF] mb-1">10+</div>
                <div className="text-sm text-gray-500">Technicians</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#00D9FF] mb-1">5K+</div>
                <div className="text-sm text-gray-500">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border border-[#2a3f5f] rounded-lg p-6 hover:border-[#00D9FF]/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.2)] group"
                >
                  <div className="w-12 h-12 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#00D9FF]/20 transition-colors">
                    <Icon className="h-6 w-6 text-[#00D9FF]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
