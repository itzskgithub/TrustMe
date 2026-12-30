"use client";

import { useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Nav } from "../components/Nav";
import { Sidebar } from "../components/Sidebar";

const sections = ["Overview", "Browse Categories", "Find Brokers", "My Posts",
  "Inquiries", "Chats", "Deals", "Payments", "Settings"];

const sample = [
  { name: "Active Posts", count: 2, section: "My Posts", rows: ["2 BHK flat in Noida", "Second-hand Honda City"] },
  { name: "New Responses", count: 3, section: "Inquiries", rows: ["2 BHK flat · 2 replies", "Honda City · 1 reply"] },
  { name: "Ongoing Deals", count: 1, section: "Deals", rows: ["Office space in Delhi"] },
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = sections.filter(label => label.toLowerCase().includes(term));
  const detail = sample.find(item => item.section === active);

  function select(label: string) {
    setActive(label);
    setQuery("");
  }

  return (
    <div className="dashboard">
      <Sidebar items={sections} active={active} onSelect={select} />
      <div className="workspace">
        <Nav query={query} onSearch={setQuery} />
        <main>
          <small>Dashboard</small>
          <h1 aria-live="polite">{term ? "Search results" : active}</h1>
          {term ? (
            <Card>
              {matches.length ? matches.map(label => (
                <Button key={label} variant="quiet" onClick={() => select(label)}>{label}</Button>
              )) : <p>No matching sections. Try “Deals”.</p>}
              <Button onClick={() => setQuery("")}>Clear search</Button>
            </Card>
          ) : active === "Overview" ? (
            <div className="cards">
              {sample.map(item => (
                <Card key={item.section}>
                  <h2>{item.name}</h2>
                  <strong className="count">{item.count}</strong>
                  <Button onClick={() => select(item.section)}>View {item.section}</Button>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              {detail ? <ul>{detail.rows.map(row => <li key={row}>{row}</li>)}</ul>
                : <p>This section is planned for the implementation phase, it is still in progress.</p>}
              <Button variant="quiet" onClick={() => select("Overview")}>Back to overview</Button>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
