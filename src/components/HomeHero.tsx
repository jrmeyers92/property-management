import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Clock,
  DollarSign,
  Phone,
  Star,
  Users,
} from "lucide-react";
import React from "react";
import { TypographyH1 } from "./ui/typography/TypograpghyH1";
import { TypographyH2 } from "./ui/typography/TypograpghyH2";
import { TypographyP } from "./ui/typography/TypograpghyP";
import { TypographyBlockquote } from "./ui/typography/TypographyBlockquote";

export default function HomeHero() {
  const features = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Emergency Response",
      description: "Dispatch contractors in under 2 minutes, not 2 hours",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Real-Time Updates",
      description: "Track work progress from request to completion",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Cost Control",
      description: "Transparent pricing and expense tracking",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Contractor Network",
      description: "Vetted, rated contractors in St. Louis metro",
    },
  ];

  const testimonials = [
    {
      quote:
        "Cut my emergency response time from 30 minutes to 2 minutes. Worth every penny.",
      name: "Sarah M.",
      title: "Property Manager, 15 units",
    },
    {
      quote:
        "Finally, a system that actually works for small property managers like me.",
      name: "Mike R.",
      title: "Landlord, 8 properties",
    },
  ];

  const stats = [
    { number: "< 2 min", label: "Average Response Time" },
    { number: "4.8★", label: "Contractor Rating" },
    { number: "24/7", label: "Emergency Support" },
    { number: "$30/mo", label: "Starting Price" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-8">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">MT</span>
          </div>
          <span className="font-semibold text-xl">MaintenanceTracker</span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-600 hover:text-gray-900">
            Features
          </a>
          <a href="#pricing" className="text-gray-600 hover:text-gray-900">
            Pricing
          </a>
          <Button variant="outline">Sign In</Button>
          <Button>Get Demo</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-4xl py-16 sm:py-24">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6">
              Built for St. Louis Property Managers
            </Badge>

            <TypographyH1
              text="Stop Scrambling for Contractors During Emergencies"
              className="mb-6 text-5xl lg:text-6xl"
            />

            <TypographyP
              text="Dispatch vetted contractors in under 2 minutes. Track repairs in real-time. Never lose money on maintenance chaos again."
              className="mb-8 text-xl max-w-3xl mx-auto"
            />

            <div className="flex items-center justify-center gap-x-6 mb-12">
              <Button size="lg" className="text-lg px-8 py-3">
                Get Free Demo
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                <Phone className="mr-2 h-5 w-5" />
                Call (314) 555-0123
              </Button>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <TypographyH2
            text="The Reality of Property Management Emergencies"
            className="mb-12"
          />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <h3 className="font-semibold text-red-800 mb-2">
                  3:00 AM Saturday
                </h3>
                <p className="text-red-700">
                  "Pipe burst in unit 2B! Water everywhere!"
                </p>
              </div>

              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                  </div>
                  <p className="text-gray-700">
                    Call your go-to plumber → Voicemail
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                  </div>
                  <p className="text-gray-700">
                    Call backup plumber → "I'm booked until Tuesday"
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                  </div>
                  <p className="text-gray-700">
                    Google "emergency plumber" → $400/hour unknown contractor
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                  </div>
                  <p className="text-gray-700">
                    Tenant calls again → "When is someone coming?"
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-r-lg">
                <h3 className="font-semibold text-green-800 mb-2">
                  With MaintenanceTracker
                </h3>
                <p className="text-green-700">
                  Emergency logged → Contractor dispatched → Problem solved
                </p>
              </div>

              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <p className="text-gray-700">Log emergency in 30 seconds</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <p className="text-gray-700">
                    Available contractors notified instantly
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <p className="text-gray-700">Tenant gets automatic updates</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                  <p className="text-gray-700">
                    All costs and photos documented
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <TypographyH2
            text="Built for Small Property Managers"
            className="mb-4"
          />
          <TypographyP
            text="Simple, powerful tools that actually work for 1-50 unit property managers"
            className="mb-12 text-lg"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm border"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2 text-left">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm text-left">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <TypographyH2
            text="What Property Managers Are Saying"
            className="mb-12"
          />

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-50 p-8 rounded-lg">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <TypographyBlockquote
                  text={testimonial.quote}
                  className="border-l-blue-500 text-lg mb-4"
                />
                <div className="text-right">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <TypographyH2
            text="Ready to Stop Emergency Scrambling?"
            className="text-white mb-4"
          />
          <TypographyP
            text="Join St. Louis property managers who've eliminated maintenance chaos"
            className="text-blue-100 mb-8 text-lg"
          />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Get Free Demo Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call (314) 555-0123
            </Button>
          </div>

          <p className="text-blue-200 text-sm mt-6">
            Free 30-day trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}
