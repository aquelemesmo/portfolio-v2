import type {SVGProps} from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({children, ...props}: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
            {children}
        </svg>
    );
}

export const ArrowRightIcon = (props: IconProps) => <Icon {...props}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></Icon>;

export const ArrowUpRightIcon = (props: IconProps) => <Icon {...props}><path d="M7 17 17 7"/><path d="M8 7h9v9"/></Icon>;

export const ArrowUpIcon = (props: IconProps) => <Icon {...props}><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></Icon>;

export const ChevronLeftIcon = (props: IconProps) => <Icon {...props}><path d="m15 18-6-6 6-6"/></Icon>;

export const ChevronRightIcon = (props: IconProps) => <Icon {...props}><path d="m9 18 6-6-6-6"/></Icon>;

export const CloseIcon = (props: IconProps) => <Icon {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></Icon>;

export const PlayIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/></Icon>;

export const ImageIcon = (props: IconProps) => <Icon {...props}><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m21 15-4-4L5 21"/></Icon>;

export const GlobeIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/></Icon>;

export const CodeIcon = (props: IconProps) => <Icon {...props}><path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/></Icon>;

export const CubeIcon = (props: IconProps) => <Icon {...props}><path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/></Icon>;

export const FilmIcon = (props: IconProps) => <Icon {...props}><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10 9.5 4.5 2.5-4.5 2.5z"/></Icon>;

export const BotIcon = (props: IconProps) => <Icon {...props}><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1"/><path d="M9 13v1.5"/><path d="M15 13v1.5"/></Icon>;
