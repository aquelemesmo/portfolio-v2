import type {ModalPage, ProjectCategory, ProjectType} from "../types/ProjectType.tsx";

export const projects: ProjectType[] = [
    {category: "Minecraft Server", title: "ComplexoCraft", image: "/png/project/complexocraft.png", gifs: ["/gif/project/complexocraft/gif-1.gif", "/gif/project/complexocraft/gif-2.gif", "/gif/project/complexocraft/gif-3.gif", "/gif/project/complexocraft/gif-4.gif"]},
    {category: "Minecraft Server", title: "RedeSoul", image: "/png/project/redesoul.png", gifs: ["/gif/project/redesoul/gif-1.gif", "/gif/project/redesoul/gif-2.gif", "/gif/project/redesoul/gif-3.gif", "/gif/project/redesoul/gif-4.gif", "/gif/project/redesoul/gif-5.gif", "/gif/project/redesoul/gif-6.gif"]},
    {category: "Minecraft Server", title: "RedeInsanos", image: "/png/project/redeinsanos.png", gifs: ["/gif/project/redeinsanos/gif-1.gif", "/gif/project/redeinsanos/gif-2.gif", "/gif/project/redeinsanos/gif-3.gif", "/gif/project/redeinsanos/gif-4.gif", "/gif/project/redeinsanos/gif-5.gif", "/gif/project/redeinsanos/gif-6.gif"]},
    {category: "Minecraft Server", title: "BedWars", image: "/png/project/bedwars.png", media: ["/png/project/video/bedwars.mp4"]},
    {category: "Minecraft Server", title: "CandySMP", image: "/png/project/candysmp.png", media: ["/png/project/video/candysmp1.mp4", "/png/project/video/candysmp2.mp4", "/png/project/video/candysmp3.mp4", "/png/project/video/candysmp4.mp4", "/png/project/video/candysmp5.mp4", "/png/project/video/candysmp6.mp4"]},
    {category: "Video Editor", title: "EcoStudios", image: "/png/project/ecostudios.png", links: ["https://www.kkinstagram.com/reel/DaX4kS0xUiu/?utm_source=ig_web_button_share_sheet&igsh=MzRlODBiNWFlZA==", "https://www.instagram.com/reel/DaVhc1Wxg5_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", "https://www.instagram.com/reel/DaNyIf9xb-i/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", "https://www.instagram.com/reel/DaLWgIRRE02/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==", "https://www.instagram.com/reel/DaIoc72x4HC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="]},
    {category: "Video Editor", title: "TheKingJohn_", image: "/png/project/thekingjohn1.png", links: ["https://www.youtube.com/watch?v=oAlt1H-wLVY", "https://www.youtube.com/watch?v=u0k1n-BupHM&t=5s", "https://www.youtube.com/watch?v=CGbjLkFPtJQ&t=167s"]},
    {category: "Video Editor", title: "WesleyJK", image: "/png/project/wesleyjk.png", links: ["https://www.youtube.com/watch?v=6k5eDs-2oII&t=28s", "https://www.youtube.com/watch?v=6bBmpillb7s"]},
    // {category: "Video Editor", title: "aquelejack", image: "/png/project/aquelejack.png", links: ["https://www.youtube.com/watch?v=oThDQroSEkY&t=1s", "https://youtu.be/Q8MZkn9G9wo?si=WXCg5dPmM7wZV0Xc", "https://youtu.be/lMK_fyApFMg?si=cfVhbq_oVuQF_VNL", "https://youtu.be/MKD16TvAwco?si=ASSrkUgNGqVpTvmL", "https://youtu.be/xUjSEDPwLf8?si=8zXGXQAL6Z0jRG3X", "https://youtu.be/9hUp6xEqnK8?si=NAcPTBPsp4cWx5ih", "https://youtu.be/s8I_pBxwwhY?si=dX25znrK7sEWK9Jc", "https://youtu.be/wPKMW5A1_HE?si=ofoRCFs0HaVOD77j", "https://youtu.be/wl8BN-ijE_c?si=c8GPQhwoUJ34jS9K", "https://youtu.be/tqSpokeO3pU?si=-4CpHcblZ-ZfYVqa", "https://youtu.be/yDDvpygbfeA?si=O4vX2TIbHlh62hhX", "https://youtu.be/12x0f9i1J8M?si=Z1jb7f4OAN1PLYaS"]},
    {category: "Website (Front-End)", title: "Color Gradient", image: "/png/project/color-gradient.png", links: ["https://color-gradient-eight.vercel.app/"]},
]

export const categoryOrder: ProjectCategory[] = ["Minecraft Server", "Website (Front-End)", "Video Editor", "Discord Bot"];

const videoHosts = ["youtube.com", "youtu.be", "instagram.com", "tiktok.com"];

export const isVideoFile = (src: string) => /\.(mp4|webm|ogg)$/i.test(src);

export const isVideoLink = (src: string) => {
    try {
        const {hostname} = new URL(src);
        return videoHosts.some((host) => hostname.includes(host));
    } catch {
        return false;
    }
}

export const getProjectPages = (project: ProjectType): ModalPage[] => [
    ...[...(project.gifs || []), ...(project.media || [])].map((src) => ({
        type: "media" as const,
        src,
        alt: `${project.title} project media`,
    })),
    ...(project.links || []).map((src, index) => ({
        type: "link" as const,
        src,
        label: `${project.title} page ${index + 1}`,
    })),
];

export const getProjectStats = (project: ProjectType) => {
    const media = [...(project.gifs || []), ...(project.media || [])];
    const links = project.links || [];

    return {
        images: media.filter((src) => !isVideoFile(src)).length,
        videos: media.filter(isVideoFile).length + links.filter(isVideoLink).length,
        sites: links.filter((src) => !isVideoLink(src)).length,
    };
}
