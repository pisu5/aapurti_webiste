
import React from "react";
import {
  Settings,
  Sprout,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import logo from "../assets/logo (1).svg";

const MaintenancePage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8FAF9] text-[#1F2933] flex flex-col">

      {/* Background */}
      <div className="absolute -top-48 -right-40 h-[550px] w-[550px] rounded-full border border-[#2F6B4F]/10 pointer-events-none" />
      <div className="absolute -bottom-64 -left-40 h-[600px] w-[600px] rounded-full border border-[#2F6B4F]/10 pointer-events-none" />

      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#2F6B4F] via-[#D4A017] to-[#2F6B4F]" />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-10 lg:px-16">

        <a href="/" className="flex items-center">
          <img
            src={logo}
            alt="Aapurti Agribusiness Systems"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </a>

        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4A017]/30 bg-[#D4A017]/10 px-3.5 py-2 sm:px-5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4A017] opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D4A017]" />
          </span>
          <span className="text-[9px] font-bold tracking-[1.5px] text-[#8B6A2B] sm:text-[10px]">
            SYSTEM MAINTENANCE
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-12 text-center sm:px-8">

        {/* Illustration */}
        <div className="relative mb-10 flex h-48 w-48 items-center justify-center rounded-full border border-[#2F6B4F]/10 bg-[#E3EFE9] sm:h-56 sm:w-56">

          <div className="absolute inset-4 rounded-full border border-dashed border-[#2F6B4F]/20 animate-[spin_35s_linear_infinite]" />

          <div className="absolute right-7 top-7 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
            <Settings size={22} className="animate-[spin_12s_linear_infinite] text-[#2F6B4F]" />
          </div>

          <div className="absolute bottom-7 left-7 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
            <Sprout size={22} className="text-[#8B6A2B]" />
          </div>

          <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-[#2F6B4F]/10 bg-white shadow-xl shadow-[#2F6B4F]/10">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3EFE9]">
              <ShieldCheck size={29} className="text-[#2F6B4F]" />
            </div>
            <div className="h-1 w-12 rounded-full bg-[#E3EFE9]" />
            <div className="mt-1.5 h-1 w-8 rounded-full bg-[#EEF2F0]" />
          </div>

          <span className="absolute -bottom-2 rounded-full border border-[#2F6B4F]/10 bg-white px-4 py-1.5 text-[9px] font-bold tracking-[2px] text-[#2F6B4F] shadow-sm">
            UPGRADING
          </span>
        </div>

        {/* Eyebrow */}
        <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold tracking-[3px] text-[#2F6B4F] sm:text-xs">
          <span className="h-px w-7 bg-[#D4A017]" />
          WE'LL BE BACK SHORTLY
          <span className="h-px w-7 bg-[#D4A017]" />
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1F2933] sm:text-5xl lg:text-6xl">
          We're Making Things
          <span className="mt-2 block text-[#2F6B4F]">
            Better for You.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-xl text-sm leading-8 text-[#6B7280] sm:text-base">
          Aapurti is undergoing scheduled website maintenance.
          We're improving our digital experience to deliver
          more reliable agricultural intelligence and services.
          We'll be back online soon.
        </p>

        {/* Notice */}
        <div className="mt-9 flex w-full max-w-lg items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 text-left shadow-sm sm:p-6">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F3EAD7]">
            <Settings size={23} className="text-[#8B6A2B]" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#1F2933]">
              Something better is on the way!
            </h3>
            <p className="mt-1 text-xs leading-5 text-[#6B7280]">
              Our team is working to improve your experience.
              Thank you for your patience and support.
            </p>
          </div>
        </div>

        <p className="mt-9 text-sm font-semibold text-[#2F6B4F]">
          Thank you for your continued trust in Aapurti.
        </p>

      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#E5E7EB] px-5 py-6 text-center sm:flex-row sm:px-10 lg:px-16">

        <p className="text-[11px] text-[#6B7280]">
          © {new Date().getFullYear()} Aapurti Agribusiness Systems Pvt. Ltd.
        </p>

        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#2F6B4F]">
          <Sprout size={14} />
          Driving Innovation in Agriculture
          <ArrowUpRight size={13} className="text-[#D4A017]" />
        </div>

      </footer>
    </div>
  );
};

export default MaintenancePage;
