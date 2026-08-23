export interface HeaderAction {
  label: string;
  href: string;
}

export interface HeaderLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeaderConfig {
  sticky: boolean;
  showTopBar: boolean;
}