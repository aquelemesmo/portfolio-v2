import type {ProjectCategory} from "../types/ProjectType.tsx";

const plural = (count: number, singular: string, pluralForm: string) => `${count} ${count === 1 ? singular : pluralForm}`;

const en = {
    meta: {
        title: "Lucas Gomes — Portfolio",
    },
    nav: {
        projects: "Projects",
        about: "About",
        language: "Change language",
    },
    hero: {
        role: "Full Stack Developer",
        titleStart: "I build digital experiences that",
        titleHighlight: "stand out.",
        subtitle: "Minecraft servers, video edits and modern websites — crafted with attention to every detail.",
        primaryCta: "View projects",
        secondaryCta: "About me",
    },
    projects: {
        eyebrow: "Portfolio",
        title: "Projects that speak for themselves.",
        subtitle: "Choose a category to explore everything I've created — then click any project to see it in action.",
        filterLabel: "Filter projects by category",
        all: "All",
        allDescription: "Every project I've worked on, in one place.",
        view: "View project",
        categories: {
            "Minecraft Server": "Minecraft Server",
            "Website (Front-End)": "Web Development",
            "Discord Bot": "Discord Bot",
            "Video Editor": "Video Editing",
        } satisfies Record<ProjectCategory, string>,
        stats: {
            images: (count: number) => plural(count, "preview", "previews"),
            videos: (count: number) => plural(count, "video", "videos"),
            sites: (count: number) => count === 1 ? "Live website" : plural(count, "website", "websites"),
        },
    },
    modal: {
        close: "Close",
        previous: "Previous",
        next: "Next",
        goTo: (index: number) => `Go to item ${index}`,
        openOriginal: "Open original",
    },
    about: {
        eyebrow: "About me",
        title: "Developing goes beyond writing code.",
        paragraphs: [
            "I'm a technology developer passionate about transforming curiosity into digital solutions. My journey began as a self-taught learner and today is consolidated with an academic foundation in Computer Science, IT training and courses.",
            "With experience in Full Stack web development and in creating automation bots for Discord, I focus on building functional interfaces and efficient architectures — delivering real value through scalable, well-structured projects centered on user experience.",
        ],
        stackTitle: "Tech stack",
        servicesTitle: "What I do",
        services: {
            web: {title: "Web Development", description: "Responsive interfaces and full stack applications built with modern tools."},
            minecraft: {title: "Minecraft Servers", description: "Complete networks and game modes such as BedWars and SMP."},
            video: {title: "Video Editing", description: "Dynamic edits for YouTube videos and Instagram reels."},
            discord: {title: "Discord Bots", description: "Automation bots that keep communities organized."},
        },
    },
    footer: {
        madeBy: "Made by Lucas Gomes",
        backToTop: "Back to top",
    },
};

export type Dictionary = typeof en;

const pt: Dictionary = {
    meta: {
        title: "Lucas Gomes — Portfólio",
    },
    nav: {
        projects: "Projetos",
        about: "Sobre",
        language: "Mudar idioma",
    },
    hero: {
        role: "Desenvolvedor Full Stack",
        titleStart: "Crio experiências digitais que",
        titleHighlight: "se destacam.",
        subtitle: "Servidores de Minecraft, edições de vídeo e sites modernos — feitos com atenção a cada detalhe.",
        primaryCta: "Ver projetos",
        secondaryCta: "Sobre mim",
    },
    projects: {
        eyebrow: "Portfólio",
        title: "Projetos que falam por si.",
        subtitle: "Escolha uma categoria para explorar tudo o que já criei — e clique em qualquer projeto para vê-lo em ação.",
        filterLabel: "Filtrar projetos por categoria",
        all: "Todos",
        allDescription: "Todos os projetos que já fiz, em um só lugar.",
        view: "Ver projeto",
        categories: {
            "Minecraft Server": "Servidor de Minecraft",
            "Website (Front-End)": "Desenvolvimento Web",
            "Discord Bot": "Bot para Discord",
            "Video Editor": "Edição de Vídeo",
        },
        stats: {
            images: (count) => plural(count, "prévia", "prévias"),
            videos: (count) => plural(count, "vídeo", "vídeos"),
            sites: (count) => count === 1 ? "Site no ar" : plural(count, "site", "sites"),
        },
    },
    modal: {
        close: "Fechar",
        previous: "Anterior",
        next: "Próximo",
        goTo: (index) => `Ir para o item ${index}`,
        openOriginal: "Abrir original",
    },
    about: {
        eyebrow: "Sobre mim",
        title: "Desenvolver vai além de escrever código.",
        paragraphs: [
            "Sou um desenvolvedor de tecnologia apaixonado por transformar curiosidade em soluções digitais. Minha jornada começou de forma autodidata e hoje se consolida com uma base acadêmica em Ciência da Computação, formação em TI e cursos.",
            "Com experiência em desenvolvimento web Full Stack e na criação de bots de automação para Discord, foco em construir interfaces funcionais e arquiteturas eficientes — entregando valor real por meio de projetos escaláveis, bem estruturados e centrados na experiência do usuário.",
        ],
        stackTitle: "Tecnologias",
        servicesTitle: "O que eu faço",
        services: {
            web: {title: "Desenvolvimento Web", description: "Interfaces responsivas e aplicações full stack com ferramentas modernas."},
            minecraft: {title: "Servidores de Minecraft", description: "Redes completas e modos de jogo como BedWars e SMP."},
            video: {title: "Edição de Vídeo", description: "Edições dinâmicas para vídeos do YouTube e reels do Instagram."},
            discord: {title: "Bots para Discord", description: "Bots de automação que mantêm comunidades organizadas."},
        },
    },
    footer: {
        madeBy: "Feito por Lucas Gomes",
        backToTop: "Voltar ao topo",
    },
};

export const translations = {en, pt};

export type Language = keyof typeof translations;
