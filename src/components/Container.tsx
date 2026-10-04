import type {ProjectType} from "../types/ProjectType.tsx";
import Projects from "./Projects.tsx";
import About from "./About.tsx";

type Props = {
    onOpenProject: (project: ProjectType) => void;
}

export default function Container({onOpenProject}: Props) {
    return (
        <main>
            <Projects onOpenProject={onOpenProject}/>
            <About/>
        </main>
    )
}
