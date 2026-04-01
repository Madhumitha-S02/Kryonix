"use client";

import { useState } from "react";
import api from "../../services/api";
import PageNav from "../../components/PageNav";

export default function StudyPlanner() {
  const [subject, setSubject] = useState("");
  const [hours, setHours] = useState("");
  const [schedule, setSchedule] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    try {
      setLoading(true);

      const res = await api.post("/study-plan", {
        subject,
        hours_per_day: hours,
      });

      console.log("API RESPONSE 👉", res.data);

      // ✅ SAFE HANDLING
      const data = res.data.schedule || res.data;

      let finalSchedule: string[] = [];

      if (Array.isArray(data)) {
        finalSchedule = data;
      } else if (typeof data === "string") {
        finalSchedule = data.split(/[\n,]/).map((s) => s.trim());
      } else if (typeof data === "object") {
        finalSchedule = Object.values(data);
      }

      setSchedule(finalSchedule);
    } catch (err) {
      console.error("Error generating study plan:", err);
      setSchedule([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-r from-teal-500 to-blue-600 ${
        schedule.length > 0 ? "p-4" : "flex items-center justify-center"
      }`}
    >
      <div
        className="bg-white shadow-xl rounded-2xl p-8 w-full transition-all duration-500"
        style={{
          maxWidth: schedule.length > 0 ? "98%" : "700px",
          margin: "0 auto",
        }}
      >
        <h1 className="text-3xl text-blue-600 font-bold mb-6 text-center">
          Study Planner
        </h1>

        {/* Inputs */}
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <input
            className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Hours per day"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />

          <button
            className="bg-teal-500 hover:bg-teal-600 transition text-white px-4 py-2 rounded-lg disabled:opacity-60"
            onClick={generatePlan}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Plan"}
          </button>
        </div>

        {/* Output */}
        <div
          className={`mt-6 space-y-2 ${
            schedule.length > 0 ? "max-h-[70vh] overflow-y-auto" : ""
          }`}
        >
          {schedule.length > 0 ? (
            schedule.map((s, i) => (
              <p
                key={i}
                className="p-3 bg-gray-100 rounded-lg shadow-sm whitespace-pre-line"
              >
                {s}
              </p>
            ))
          ) : (
            <p className="text-gray-500 text-center">
              No plan generated yet
            </p>
          )}
        </div>

        <PageNav />
      </div>
    </div>
  );
}