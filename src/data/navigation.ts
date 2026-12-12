export interface NavItem {
  label: string;
  href: string;
}

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Humidification", href: "/humidification/" },
  { label: "RO Plants", href: "/ro-plants/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];

export const footerQuickLinks = mainNavigation;
