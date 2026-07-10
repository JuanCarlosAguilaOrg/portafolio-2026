import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";
import { MissionBriefing } from "@/components/main/mission-briefing";
import { MissionTimeline } from "@/components/main/mission-timeline"
import { MissionControl  } from "@/components/main/mission-control";
export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <MissionBriefing />
        <MissionTimeline />
        <MissionControl />
        <Skills />
        <Projects />
      </div>
    </main>
  );
}
