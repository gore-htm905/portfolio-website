import type { SVGProps } from "react";
import {
  CircuitBoard,
  Download as DownloadIcon,
  ExternalLink as ExternalLinkIcon,
  FlaskConical,
  FolderGit2,
  Github as GithubIcon,
  Globe,
  Layers3,
  Linkedin as LinkedinIcon,
  MapPin,
  RadioTower,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

type IconWrapperProps = LucideProps;

function createIcon(Icon: LucideIcon, defaultSize: number, defaultClassName = "") {
  return function WrappedIcon({ className, size = defaultSize, ...props }: IconWrapperProps) {
    return (
      <Icon
        aria-hidden="true"
        focusable="false"
        className={[defaultClassName, className].filter(Boolean).join(" ")}
        size={size}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        {...props}
      />
    );
  };
}

export const Icons = {
  Github: createIcon(GithubIcon, 20),
  Linkedin: createIcon(LinkedinIcon, 20),
  LeetCode: ({ className, ...props }: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={["w-5 h-5 transition-transform hover:scale-110", className].filter(Boolean).join(" ")} {...props}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
    </svg>
  ),
  GeeksForGeeks: ({ className, ...props }: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={["w-5 h-5 transition-transform hover:scale-110", className].filter(Boolean).join(" ")} {...props}>
      <path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h2.5v2H7a.5.5 0 0 0-.5.5v2h3v2h-3v2a.5.5 0 0 0 .5.5h2.5v2H7a2.5 2.5 0 0 1-2.5-2.5v-6Zm8 0A2.5 2.5 0 0 1 15 5h2.5v2H15a.5.5 0 0 0-.5.5v2h3v2h-3v2a.5.5 0 0 0 .5.5h2.5v2H15a2.5 2.5 0 0 1-2.5-2.5v-6Z"/>
      <path d="M2 4.5A2.5 2.5 0 0 1 4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15Zm2.5-.5a.5.5 0 0 0-.5.5v15a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5h-15Z"/>
    </svg>
  ),
  Repository: createIcon(FolderGit2, 16),
  LiveDemo: createIcon(Globe, 16),
  ExternalLink: createIcon(ExternalLinkIcon, 14),
  Location: createIcon(MapPin, 16),
  Download: createIcon(DownloadIcon, 16),
  Simulation: createIcon(FlaskConical, 24),
  FullStack: createIcon(Layers3, 24),
  Hardware: createIcon(CircuitBoard, 24),
  CoreEngineering: createIcon(RadioTower, 24),
};
