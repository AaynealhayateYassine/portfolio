import { useEffect, useState } from "react";
import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  Profile,
  SkillGroup,
  WordPressProject,
} from "../lib/types";

interface PortfolioData {
  profile: Profile;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  wordpressProjects: WordPressProject[];
  skills: SkillGroup[];
}

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: PortfolioData };

export function usePortfolioData(): State {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [profile, experience, education, projects, wordpressProjects, skills] = await Promise.all([
          fetch("/api/profile").then((r) => r.json()),
          fetch("/api/experience").then((r) => r.json()),
          fetch("/api/education").then((r) => r.json()),
          fetch("/api/projects").then((r) => r.json()),
          fetch("/api/wordpress-projects").then((r) => r.json()),
          fetch("/api/skills").then((r) => r.json()),
        ]);
        if (!cancelled) {
          setState({
            status: "ready",
            data: { profile, experience, education, projects, wordpressProjects, skills },
          });
        }
      } catch {
        if (!cancelled) {
          setState({ status: "error", message: "Impossible de charger les données du portfolio." });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
