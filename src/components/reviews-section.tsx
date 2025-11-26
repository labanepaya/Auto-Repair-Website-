"use client";

import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
    review:
      "Exceptional service! The team diagnosed my transmission issue quickly and had me back on the road in no time. Highly professional and transparent pricing.",
    date: "2 weeks ago",
  },
  {
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 5,
    review:
      "Best auto shop in town! They went above and beyond to fix my brake system. The technicians are knowledgeable and the facility is spotless.",
    date: "1 month ago",
  },
  {
    name: "Emily Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    rating: 5,
    review:
      "I've been bringing my car here for years. Consistent quality, fair prices, and they always explain what needs to be done. Trustworthy team!",
    date: "3 weeks ago",
  },
  {
    name: "David Thompson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 5,
    review:
      "Outstanding engine diagnostics! They found an issue other shops missed. Saved me from a potential breakdown. Can't recommend them enough!",
    date: "1 week ago",
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-[#0a1628] to-[#0f1a2e] relative">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-[#00D9FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#0066CC]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#00D9FF]" />
              <span className="text-[#00D9FF] font-semibold uppercase tracking-wider text-sm">
                Testimonials
              </span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#00D9FF]" />
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about
            our services.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="bg-gradient-to-br from-[#1a2942] to-[#0f1a2e] border-[#2a3f5f] p-6 hover:border-[#00D9FF]/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.2)] relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="h-12 w-12 text-[#00D9FF]" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#00D9FF] text-[#00D9FF]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 relative z-10">
                "{review.review}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                <Avatar className="h-10 w-10 border-2 border-[#00D9FF]/30">
                  <AvatarImage src={review.avatar} alt={review.name} />
                  <AvatarFallback className="bg-[#00D9FF]/20 text-[#00D9FF]">
                    {review.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-white text-sm">{review.name}</div>
                  <div className="text-xs text-gray-500">{review.date}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00D9FF] mb-2">4.9/5</div>
            <div className="text-sm text-gray-400">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00D9FF] mb-2">500+</div>
            <div className="text-sm text-gray-400">Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00D9FF] mb-2">100%</div>
            <div className="text-sm text-gray-400">Verified</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00D9FF] mb-2">98%</div>
            <div className="text-sm text-gray-400">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
