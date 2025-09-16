import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Phone, Shield, Users } from "lucide-react";
import React from "react";

export default function HomeHero() {
  const quickFeatures = [
    "2-minute contractor dispatch",
    "Real-time progress tracking",
    "Vetted local contractors",
    "Emergency 24/7 support",
  ];

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50 ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16 sm:py-20 ">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            <Badge variant="secondary" className="mb-4">
              Built for Small Property Managers
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Stop Scrambling for{" "}
              <span className="text-blue-600">Emergency Repairs</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
              Dispatch vetted contractors in under 2 minutes. Track repairs in
              real-time. Built specifically for 1-50 unit property managers.
            </p>

            {/* Quick Features List */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {quickFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-gray-700"
                >
                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
              <Button size="lg" className="text-lg px-8 py-3 w-full sm:w-auto">
                Get Free Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-3 w-full sm:w-auto"
              >
                <Phone className="mr-2 h-5 w-5" />
                (314) 555-0123
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Free 30-day trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Setup in 5 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>200+ St. Louis landlords</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            {/* Mock Dashboard Preview */}
            <div className="bg-white rounded-xl shadow-2xl border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">
                  Emergency Request
                </h3>
                <Badge variant="destructive">URGENT</Badge>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="font-medium text-gray-900">
                      Pipe burst - Unit 2B
                    </p>
                    <p className="text-sm text-gray-600">
                      Reported 2 minutes ago
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-gray-900">
                      Contractor dispatched
                    </p>
                    <p className="text-sm text-gray-600">
                      Mike's Plumbing - ETA 15 min
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg opacity-60">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-gray-900">Work completed</p>
                    <p className="text-sm text-gray-600">
                      Photos & invoice attached
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="font-bold text-green-600">1 min 47 sec</span>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-4 border">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  &lt; 2 min
                </div>
                <div className="text-xs text-gray-600">Avg Response</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-4 border">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">4.9★</div>
                <div className="text-xs text-gray-600">Contractor Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
