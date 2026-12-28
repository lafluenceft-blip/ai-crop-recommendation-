"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Droplets,
  FileText,
  FlaskConical,
  ShieldCheck,
  Sprout,
  Thermometer,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { HeroVisual } from "@/components/HeroVisual";
import { LANDING_FAQS } from "@/lib/constants";

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F6F7F1] text-[#0F1F0D]">
      {/* Dark Organic Green Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F260C]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <BrandLogo dark />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80">
            <a href="#how-it-works" className="hover:text-[#9FE03A] transition-colors">
              How It Works
            </a>
            <a href="#soil-factors" className="hover:text-[#9FE03A] transition-colors">
              Soil Intelligence
            </a>
            <a href="#why-agrimind" className="hover:text-[#9FE03A] transition-colors">
              Why AgriMind
            </a>
            <Link href="/crops" className="hover:text-[#9FE03A] transition-colors">
              Crop Guide
            </Link>
            <a href="#faq" className="hover:text-[#9FE03A] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/recommend"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#9FE03A] px-5 py-2 text-sm font-semibold text-[#0F260C] hover:bg-[#b0ec4c] transition-colors"
            >
              <span>Analyse Soil</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Rich Deep Organic Hero Section (Agrezen Style) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1C09] via-[#132E0F] to-[#1D4216] py-16 text-white sm:py-22 lg:py-26">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9FE03A]/35 bg-[#9FE03A]/10 px-4 py-1.5 text-xs font-semibold text-[#9FE03A]">
              <Sprout className="h-3.5 w-3.5" />
              <span>Smart Decisions. Better Harvests.</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Grow Smarter with{" "}
              <span className="text-[#9FE03A]">AI-Powered</span> Crop Intelligence.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c9d9bf] sm:text-lg">
              Discover suitable crops for your land using intelligent soil analysis, real crop photography, and machine learning.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/recommend"
                className="inline-flex items-center gap-2 rounded-full bg-[#9FE03A] px-7 py-3.5 text-sm font-bold text-[#0F260C] shadow-lg shadow-[#9FE03A]/15 hover:bg-[#b0ec4c] transition-colors"
              >
                <span>Explore Crop Recommendation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#c5d6ba]">
              {[
                "Real trained ML model inference",
                "22 crop images & sensor profiles",
                "Printable PDF reports",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9FE03A]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 lg:pl-6"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* 1. How AgriMind AI Works */}
      <section id="how-it-works" className="border-t border-[#dce2d0] bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5E9E26]">
              How AgriMind AI Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1F0D]">
              From soil sample to{" "}
              <span className="lime-underline relative z-0">ranked crop insights</span>{" "}
              in three steps.
            </h2>
            <p className="mt-3 text-base text-[#5E6A5A]">
              A transparent, structured workflow powered directly by our FastAPI backend and trained machine learning model.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: FlaskConical,
                title: "Enter Soil & Climate Data",
                description:
                  "Provide Nitrogen, Phosphorus, Potassium, Temperature, Humidity, Soil pH, and Rainfall — or auto-fill straight from the trained dataset.",
              },
              {
                step: "02",
                icon: Cpu,
                title: "Run Real ML Inference",
                description:
                  "Inputs are ordered strictly to match the trained classifier's feature schema and evaluated in real time.",
              },
              {
                step: "03",
                icon: BarChart3,
                title: "Review & Export Insights",
                description:
                  "Inspect the primary recommendation, compare top five ranked alternatives, visualize soil metrics, and download a PDF report.",
              },
            ].map((card) => (
              <div
                key={card.step}
                className="rounded-3xl border border-[#dce2d0] bg-[#F6F7F1] p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F260C] text-[#9FE03A]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#9FE03A]/25 px-3 py-1 text-[11px] font-bold text-[#0F260C]">
                    STEP {card.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F1F0D]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E6A5A]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Smart Crop Recommendation & 3. Understand Your Soil */}
      <section id="soil-factors" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#5E9E26]">
                Smart Crop Recommendation
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1F0D]">
                Understand the seven signals that shape your soil profile.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E6A5A]">
                AgriMind AI pairs core soil macronutrients and pH with key environmental measurements so growers can clearly see which factors influence each model prediction.
              </p>

              <div className="mt-6 rounded-3xl bg-[#0F260C] p-6 text-white">
                <p className="text-base font-bold">
                  Ready to evaluate your field?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#b9cca9]">
                  Use the interactive recommendation tool or browse real photos &amp; sensor averages for all 22 crops.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link
                    href="/recommend"
                    className="inline-flex items-center gap-2 rounded-full bg-[#9FE03A] px-5 py-2.5 text-xs font-bold text-[#0F260C] hover:bg-[#b0ec4c] transition-colors"
                  >
                    <span>Start Soil Analysis</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/crops"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    Browse 22 Crops
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: FlaskConical,
                  title: "Macronutrients (N, P, K)",
                  text: "Nitrogen, Phosphorus, and Potassium govern leaf growth, root strength, flowering, and plant stress resilience.",
                },
                {
                  icon: Sprout,
                  title: "Soil pH Balance",
                  text: "Acidity and alkalinity influence how effectively plant roots can absorb available nutrients from the soil.",
                },
                {
                  icon: Thermometer,
                  title: "Ambient Temperature",
                  text: "Seasonal thermal conditions determine germination timing and suitability for cool- versus warm-season crops.",
                },
                {
                  icon: Droplets,
                  title: "Humidity & Rainfall",
                  text: "Atmospheric moisture and precipitation directly shape water availability and evapotranspiration demand.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#dce2d0] bg-white p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edf4e2] text-[#0F260C]">
                    <item.icon className="h-5 w-5 text-[#4f861d]" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0F1F0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E6A5A]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. AI-Powered Agricultural Intelligence & 5. Why Choose AgriMind AI */}
      <section id="why-agrimind" className="border-t border-[#dce2d0] bg-[#0F260C] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9FE03A]">
              Why Choose AgriMind AI
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Built for clarity, honesty, and real organic workflows.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#bed0b0]">
              No black-box hype or fabricated scores—just clean software around a verified machine learning pipeline.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Model Integration",
                desc: "All predictions come directly from your actual trained classifier loaded safely by the backend API.",
              },
              {
                icon: BarChart3,
                title: "Clear Visual Analytics",
                desc: "Interactive bar charts, radar visualizations, and ranked comparisons help farmers interpret inputs at a glance.",
              },
              {
                icon: FileText,
                title: "Printable PDF Reports",
                desc: "Generate clean, structured recommendation reports complete with parameters, model details, and disclaimers.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-white/10 bg-[#173613] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#9FE03A] text-[#0F260C]">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#bdd0af]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5E9E26]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1F0D]">
              Clear answers before you plant.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {LANDING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#dce2d0] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0F1F0D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-[#5E6A5A] transition-transform ${
                        isOpen ? "rotate-180 text-[#0F260C]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#ecefe4] px-5 py-4 text-sm leading-relaxed text-[#5E6A5A]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="border-t border-white/10 bg-[#0B1C09] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <BrandLogo dark />
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#b2c5a5]">
                Smart Decisions. Better Harvests. An intelligent agriculture decision-support platform powered by real machine learning inference.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              <Link href="/dashboard" className="hover:text-[#9FE03A] transition-colors">
                Dashboard
              </Link>
              <Link href="/recommend" className="hover:text-[#9FE03A] transition-colors">
                Crop Recommendation
              </Link>
              <Link href="/crops" className="hover:text-[#9FE03A] transition-colors">
                Crop Guide
              </Link>
              <Link href="/soil-analysis" className="hover:text-[#9FE03A] transition-colors">
                Soil Analysis
              </Link>
              <Link href="/history" className="hover:text-[#9FE03A] transition-colors">
                History
              </Link>
              <Link href="/reports" className="hover:text-[#9FE03A] transition-colors">
                Reports
              </Link>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#9cb18e]">
            <p>© {new Date().getFullYear()} AgriMind AI. All rights reserved.</p>
            <p>
              Model predictions are decision-support estimates, not guarantees of agricultural yield.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
