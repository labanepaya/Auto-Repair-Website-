"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Simulate form submission
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      }, 3000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Auto Street, Mechanic City, MC 12345",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "(555) 123-4567",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "info@autocarepro.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[#0f1a2e] to-[#0a1628] relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#00D9FF]" />
              <span className="text-[#00D9FF] font-semibold uppercase tracking-wider text-sm">
                Get In Touch
              </span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#00D9FF]" />
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Book Your Appointment
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to get your vehicle serviced? Fill out the form below and we'll get back to you
            within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#2a3f5f] p-8">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#00D9FF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-[#00D9FF]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                <p className="text-gray-400">
                  We've received your message and will contact you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-[#0a1628] border-[#2a3f5f] text-white focus:border-[#00D9FF] focus:ring-[#00D9FF]"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-[#0a1628] border-[#2a3f5f] text-white focus:border-[#00D9FF] focus:ring-[#00D9FF]"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                      Phone *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-[#0a1628] border-[#2a3f5f] text-white focus:border-[#00D9FF] focus:ring-[#00D9FF]"
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                    Service Type
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-[#0a1628] border border-[#2a3f5f] text-white rounded-md px-3 py-2 focus:border-[#00D9FF] focus:ring-[#00D9FF] focus:outline-none"
                  >
                    <option value="">Select a service</option>
                    <option value="brake">Brake & Transmission Repair</option>
                    <option value="engine">Engine Diagnostics</option>
                    <option value="maintenance">Routine Maintenance</option>
                    <option value="tire">Tire Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="bg-[#0a1628] border-[#2a3f5f] text-white focus:border-[#00D9FF] focus:ring-[#00D9FF]"
                    placeholder="Tell us about your vehicle and what service you need..."
                  />
                  {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#00D9FF] to-[#0066CC] text-[#0a1628] font-bold hover:shadow-[0_0_30px_rgba(0,217,255,0.8)] transition-all duration-300"
                >
                  Send Message
                </Button>
              </form>
            )}
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card
                  key={index}
                  className="bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#2a3f5f] p-6 hover:border-[#00D9FF]/50 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-[#00D9FF]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{info.title}</h3>
                      <p className="text-gray-400">{info.content}</p>
                    </div>
                  </div>
                </Card>
              );
            })}

            {/* Map Placeholder */}
            <Card className="bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#2a3f5f] p-4 h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-[#00D9FF] mx-auto mb-2" />
                <p className="text-gray-400">Map Location</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
