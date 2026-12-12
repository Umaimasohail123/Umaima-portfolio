import { describe, expect, it } from "vitest";
import {
  certifications,
  contact,
  education,
  learning,
  profile,
  projects,
} from "@/lib/site-content";

describe("Portfolio content integrity", () => {
  it("keeps the owner's confirmed cybersecurity interests", () => {
    expect(profile.interests).toEqual([
      "Phishing Detection",
      "Network Security",
      "Digital Forensics",
    ]);
  });
  it("keeps the supplied academic marks", () => {
    expect(education.find((item) => item.title === "HSSC")?.detail).toBe("1026 out of 1100 marks");
    expect(education.find((item) => item.title === "Matric")?.detail).toBe(
      "1013 out of 1100 marks",
    );
  });
  it("uses the confirmed BS Cyber Security start year", () => {
    expect(education.find((item) => item.title === "BS Cyber Security")?.year).toBe("2026");
  });
  it("does not expose private contact fields", () => {
    expect(contact).not.toHaveProperty("email");
    expect(contact).not.toHaveProperty("phone");
    expect(contact).not.toHaveProperty("address");
  });
  it("does not substitute fake destinations for unsupplied project and GitHub links", () => {
    expect(projects).toHaveLength(3);
    for (const project of projects) expect(project.link).toBeNull();
    expect(contact.github.url).toBeNull();
  });
  it("keeps only the three detailed projects without duplicate entries", () => {
    expect(projects.map((project) => project.title)).toEqual([
      "TriCheck – Cybersecurity Threat Detection Platform",
      "Vaultify – Digital Asset Protection System",
      "Shadow Trace – Network Log Analysis & Threat Detection",
    ]);
  });
  it("transfers the supplied TriCheck tools", () => {
    expect(projects.find((project) => project.title.startsWith("TriCheck"))?.tools).toEqual([
      "HTML",
      "JavaScript",
      "CSS",
    ]);
  });
  it("transfers the supplied Vaultify tools", () => {
    expect(projects.find((project) => project.title.startsWith("Vaultify"))?.tools).toEqual([
      "C++",
      "GUI based",
    ]);
  });
  it("uses the supplied Shadow Trace tools", () => {
    expect(projects.find((project) => project.title.startsWith("Shadow Trace"))?.tools).toEqual([
      "Python",
      "HTML",
      "JavaScript",
      "CSS",
    ]);
  });
  it("keeps certificates as unearned sample entries", () => {
    expect(certifications).toHaveLength(3);
    for (const certificate of certifications) {
      expect(certificate).not.toHaveProperty("earnedDate");
      expect(certificate).not.toHaveProperty("credentialId");
    }
  });
  it("keeps the supplied foundation learning goals", () => {
    expect(learning.find((group) => group.group === "Foundations")?.items).toEqual([
      "Networking fundamentals",
      "Linux command line",
      "Operating system basics",
    ]);
  });
  it("keeps the supplied security learning goals", () => {
    expect(learning.find((group) => group.group === "Security topics")?.items).toEqual([
      "Cryptography basics",
    ]);
  });
  it("removes Web security basics from learning goals", () => {
    expect(learning.flatMap((group) => group.items)).not.toContain("Web security basics");
  });
  it("removes Log analysis from learning goals", () => {
    expect(learning.flatMap((group) => group.items)).not.toContain("Log analysis");
  });
  it("keeps the supplied programming learning goals", () => {
    expect(learning.find((group) => group.group === "Languages")?.items).toEqual([
      "C++",
      "HTML and CSS",
      "JavaScript",
    ]);
  });
  it("keeps the supplied tool learning goals", () => {
    expect(learning.find((group) => group.group === "Tools")?.items).toEqual([
      "Wireshark",
      "Nmap",
      "Git and GitHub",
    ]);
  });
  it("keeps the profile at first-semester status", () => {
    expect(profile.status).toBe("First Semester");
  });
});
