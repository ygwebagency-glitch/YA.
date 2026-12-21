import {
  skillsContent,
} from "@/content/skills";

import SkillsExplorer from "./components/SkillsExplorer";

export default function Skills() {
  return (
    <SkillsExplorer
      content={skillsContent}
    />
  );
}
