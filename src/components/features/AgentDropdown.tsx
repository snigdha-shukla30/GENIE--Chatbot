
"use client";
import React from "react";

type AgentType = "Writer" | "Planner" | "Coder";

type AgentDropdownProps = {
  selectedAgent: AgentType;
  setSelectedAgent: React.Dispatch<React.SetStateAction<AgentType>>;
  agents: readonly AgentType[];
};

export default function AgentDropdown({
  selectedAgent,
  setSelectedAgent,
  agents,
}: AgentDropdownProps) {
  return (
    <div className="p-4 flex items-center justify-end">
      <label className="mr-2 font-medium text-[#23272F]" htmlFor="agent-select">Agent:</label>
      <select
        id="agent-select"
        value={selectedAgent}
        onChange={e => setSelectedAgent(e.target.value as AgentType)}
        className="border border-[#e3e9f4] rounded-full px-4 py-2 bg-[#b0c4de] text-[#23272F] shadow focus:outline-none focus:ring-2 focus:ring-[#2563eb] transition"
      >
        {agents.map(agent => (
          <option key={agent} value={agent}>
            {agent}
          </option>
        ))}
      </select>
    </div>
  );
}


