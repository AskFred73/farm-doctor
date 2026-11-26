"use client";

import { ServiceCard } from "./service-card";
import { cn } from "@/lib/utils";
import { Leaf, Image, Calculator, Droplets, CloudRain, Cloud, Tag, TrendingUp } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export const SERVICES: Service[] = [
  {
    id: "crop-advisor",
    title: "Crop Advisor",
    description: "Recommend suitable crops and cultivation methods.",
    icon: Leaf,
  },
  {
    id: "disease-identification",
    title: "Disease Identification",
    description: "Identify possible crop problems using photographs.",
    icon: Image,
  },
  {
    id: "seed-calculator",
    title: "Seed Calculator",
    description: "Calculate seed requirements for different land areas.",
    icon: Calculator,
  },
  {
    id: "fertilizer-calculator",
    title: "Fertilizer Calculator",
    description: "Calculate fertilizer requirements.",
    icon: Droplets,
  },
  {
    id: "irrigation-advisor",
    title: "Irrigation Advisor",
    description: "Get crop-specific watering guidance.",
    icon: CloudRain,
  },
  {
    id: "weather-information",
    title: "Weather Information",
    description: "Access location-based weather information.",
    icon: Cloud,
  },
  {
    id: "mandi-prices",
    title: "Mandi Prices",
    description: "Check agricultural market prices.",
    icon: Tag,
  },
  {
    id: "profit-calculator",
    title: "Farming Profit Calculator",
    description: "Estimate cultivation costs, revenue and profit.",
    icon: TrendingUp,
  },
];

export function ServiceCards({ className }: { className?: string }) {
  return (
    <section className={cn("py-16 px-4", className)}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Agricultural Services
          </h2>
          <p className="mt-4 text-muted-foreground">
            Explore our farming tools. All modules launch in upcoming milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
