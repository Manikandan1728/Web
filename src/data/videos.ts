export interface SiteVideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  description: string;
  orientation: "landscape" | "portrait";
}

export const siteVideos: SiteVideoItem[] = [
  {
    id: "fogging-ceiling-mill",
    src: "/videos/fogging-ceiling-mill.mp4",
    poster: "/videos/fogging-ceiling-mill-poster.webp",
    title: "Fog from ceiling nozzle lines in a textile mill",
    description:
      "Overhead fogging lines dispersing fine mist above the department floor without wetting machines.",
    orientation: "landscape",
  },
  {
    id: "nozzle-line-installation",
    src: "/videos/nozzle-line-installation-portrait.mp4",
    poster: "/videos/nozzle-line-installation-poster.webp",
    title: "Nozzle line installation",
    description:
      "Installing overhead nozzle piping directly inside a textile production hall without air ducts.",
    orientation: "portrait",
  },
  {
    id: "spinning-hall-walkthrough",
    src: "/videos/spinning-hall-walkthrough-portrait.mp4",
    poster: "/videos/spinning-hall-walkthrough-poster.webp",
    title: "Spinning hall walkthrough",
    description:
      "Walkthrough of an operating textile spinning hall with overhead fogging lines.",
    orientation: "portrait",
  },
];
