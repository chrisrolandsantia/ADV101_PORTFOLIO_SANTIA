"use client";

import { useState, useMemo } from "react";
import SectionTitle from "../../components/SectionTitle";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/projects";

const CATEGORIES = ["All", "Next.js", "JavaScript", "Web Design"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section>
      <SectionTitle title="Projects" />

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={
              "rounded-lg px-4 py-2 text-sm font-medium transition " +
              (selectedCategory === cat
                ? "bg-blue-700 text-white dark:bg-blue-500 dark:text-slate-950"
                : "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800")
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="grid gap-6">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </ul>
    </section>
  );
}