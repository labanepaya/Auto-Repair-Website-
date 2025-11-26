"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Basic Service",
    price: "$79",
    description: "Essential maintenance for your vehicle",
    features: [
      "Oil & Filter Change",
      "Tire Pressure Check",
      "Fluid Level Inspection",
      "Visual Brake Inspection",
      "Battery Test",
    ],
    popular: false,
  },
  {
    name: "Premium Service",
    price: "$149",
    description: "Comprehensive care package",
    features: [
      "Everything in Basic",
      "Tire Rotation & Balance",
      "Brake System Service",
      "Engine Diagnostics",
      "Air Filter Replacement",
      "Multi-Point Inspection",
    ],
    popular: true,
  },
  {
    name: "Complete Care",
    price: "$249",
    description: "Ultimate protection plan",
    features: [
      "Everything in Premium",
      "Transmission Service",
      "Coolant System Flush",
      "Fuel System Cleaning",
      "Suspension Check",
      "12-Month Warranty",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-[#0a1628] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00D9FF]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#00D9FF]" />
              <span className="text-[#00D9FF] font-semibold uppercase tracking-wider text-sm">
                Pricing
              </span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#00D9FF]" />
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Transparent Pricing Plans
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the service package that fits your needs. All prices include parts and labor.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`relative p-8 ${
                plan.popular
                  ? "bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#00D9FF] shadow-[0_0_40px_rgba(0,217,255,0.3)] scale-105"
                  : "bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#2a3f5f]"
              } hover:border-[#00D9FF] transition-all duration-300`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-[#00D9FF] to-[#0066CC] text-[#0a1628] px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-[#00D9FF]">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/service</span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00D9FF]/20 flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 text-[#00D9FF]" />
                    </div>
                    <span className="ml-3 text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToContact}
                className={`w-full ${
                  plan.popular
                    ? "bg-gradient-to-r from-[#00D9FF] to-[#0066CC] text-[#0a1628] hover:shadow-[0_0_30px_rgba(0,217,255,0.8)]"
                    : "bg-transparent border-2 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10"
                } font-semibold transition-all duration-300`}
              >
                Book This Service
              </Button>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-2">Need a custom quote?</p>
          <button
            onClick={scrollToContact}
            className="text-[#00D9FF] font-semibold hover:underline"
          >
            Contact us for specialized pricing →
          </button>
        </div>
      </div>
    </section>
  );
}
