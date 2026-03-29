"use client";

import { useState } from "react";

const SYSTEM_TYPES = [
  "Fixed-Wing Aircraft",
  "Rotorcraft (Helicopter)",
  "UAV / Drone",
  "Spacecraft",
  "Missile / Munition",
  "Launch Vehicle",
];

const DESIGN_PHASES = [
  "Conceptual",
  "Preliminary Design",
  "Detailed Design",
  "Integration & Test",
];

const REGULATORY_FRAMEWORKS = [
  "FAR (Federal Aviation Regulations)",
  "MIL-SPEC (Military Specifications)",
  "EASA (European Union)",
  "NASA Standards",
  "FAA + MIL-SPEC Combined",
  "Commercial Off-The-Shelf (COTS)",
];

export default function AerospaceBriefPage() {
  const [systemType, setSystemType] = useState(SYSTEM_TYPES[0]);
  const [designPhase, setDesignPhase] = useState(DESIGN_PHASES[0]);
  const [regulatoryFramework, setRegulatoryFramework] = useState(REGULATORY_FRAMEWORKS[0]);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setResult("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemType,
          designPhase,
          missionProfile: formData.get("missionProfile"),
          operatingEnvironment: formData.get("operatingEnvironment"),
          performanceParams: formData.get("performanceParams"),
          regulatoryFramework,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-700 bg-clip-text text-transparent mb-2">
            Aerospace Engineering Technical Brief Generator
          </h1>
          <p className="text-gray-400">
            Generate precision aerospace technical documents — system requirements, design analysis, FMEA, and compliance matrices
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-[#1a1a2e]/80 border border-purple-900/40 rounded-xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-purple-300 border-b border-purple-900/40 pb-2">
              System Engineering Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  System / Platform Type
                </label>
                <select
                  value={systemType}
                  onChange={(e) => setSystemType(e.target.value)}
                  className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {SYSTEM_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Design Phase</label>
                <select
                  value={designPhase}
                  onChange={(e) => setDesignPhase(e.target.value)}
                  className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {DESIGN_PHASES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Regulatory Framework
                </label>
                <select
                  value={regulatoryFramework}
                  onChange={(e) => setRegulatoryFramework(e.target.value)}
                  className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {REGULATORY_FRAMEWORKS.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Mission Profile Description
              </label>
              <textarea
                name="missionProfile"
                required
                rows={4}
                placeholder="Describe the primary mission: what the system must accomplish, duration, altitude, range, payload requirements, LO/LOAL requirements, etc. Example: 'Long-range ISR (Intelligence, Surveillance, Reconnaissance) missions at altitudes of 25,000-35,000 ft for 18+ hours, carrying EO/IR sensor payload of 150 kg...'"
                className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Operating Environment
              </label>
              <textarea
                name="operatingEnvironment"
                required
                rows={3}
                placeholder="Define the operational envelope: altitude range, temperature range (-40°C to +55°C), humidity, G-force limits, icing conditions, electromagnetic environment, threat environment (for military systems)..."
                className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Key Performance Parameters
              </label>
              <textarea
                name="performanceParams"
                required
                rows={3}
                placeholder="List specific KPPs: Max Speed (M 0.85), Range (4,500 nm), Service Ceiling (45,000 ft), Takeoff Field Length (3,000 ft), Payload Capacity (500 kg), Cruise SFC (0.6 lb/hp-hr)..."
                className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-purple-900/30"
          >
            {isLoading ? "Generating Technical Brief..." : "Generate Aerospace Technical Brief"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-purple-300">
                Aerospace Engineering Technical Brief
              </h2>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-sm text-purple-400 hover:text-purple-300 border border-purple-700/40 px-3 py-1.5 rounded-lg transition-colors"
              >
                Copy to Clipboard
              </button>
            </div>
            <div className="bg-[#1a1a2e]/80 border border-purple-900/40 rounded-xl p-6">
              <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed font-mono">
                {result}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
