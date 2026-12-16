const paths = {
  users: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-6M15 22v-6M9 16h6v6H9zM8 6h2v2H8V6zm0 4h2v2H8v-2zm8-4h2v2h-2V6zm0 4h2v2h-2v-2z" />
    </>
  ),
  userCheck: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8l2 2 4-4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </>
  ),
  file: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8" />,
  settings: <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />,
  check: <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3" />,
  arrowLeft: <path d="M19 12H5M12 19l-7-7 7-7" />,
  arrowRight: <path d="M5 12h14M12 5l7 7-7 7" />,
  chevron: <path d="M9 18l6-6-6-6" />,
  link: <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />,
  compare: <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />,
  pin: (
    <>
      <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  cube: <path d="M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8" />,
  layers: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />,
  ruler: <path d="M3 17L17 3l4 4L7 21l-4-4zM7 13l2 2M10 10l2 2M13 7l2 2" />,
  clipboard: <path d="M9 4H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 2h6v4H9zM9 12h6M9 16h4" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  folder: <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />,
  pencil: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  helmet: <path d="M2 18h20v2H2zM4 18v-3a8 8 0 0 1 16 0v3M10 7.3V4h4v3.3M10 4v8M14 4v8" />,
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" />,
  key: <path d="M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />,
  bank: <path d="M3 22h18M4 10h16M12 2L3 7v3h18V7zM6 10v8M10 10v8M14 10v8M18 10v8M4 18h16v4H4z" />,
  home: <path d="M3 10l9-8 9 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" />,
  factory: <path d="M2 20V8l6 4V8l6 4V4h6v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM7 17h.01M12 17h.01M17 17h.01" />,
  image: <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21" />,
  eye: <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />,
  sun: <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />,
  megaphone: <path d="M3 11l18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6" />,
  grid: <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />,
  tick: <path d="M4 12.5l5 5L20 6.5" />,
  trash: <path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />,
  upload: <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />,
  external: <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />,
  logout: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
  code: <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
  inbox: <path d="M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z" />,
  swap: <path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" />,
  pinSolid: <path fill="currentColor" strokeWidth="0" fillRule="evenodd" d="M12 1a8.5 8.5 0 0 0-8.5 8.5C3.5 15.5 12 23 12 23s8.5-7.5 8.5-13.5A8.5 8.5 0 0 0 12 1zm0 11.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />,
  phoneSolid: <path fill="currentColor" strokeWidth="0" d="M7.5 1.5L2.8 2.6A1.7 1.7 0 0 0 1.5 4.2 18.3 18.3 0 0 0 19.8 22.5a1.7 1.7 0 0 0 1.6-1.3l1.100-4.7a1.7 1.7 0 0 0-1-2l-4.7-2a1.7 1.7 0 0 0-2 .5l-1.900 2.3a15 15 0 0 1-6.2-6.2L9 7.2a1.7 1.7 0 0 0 .5-2l-2-2.7z" />,
  mailSolid: <path fill="currentColor" strokeWidth="0" d="M3 4h18a2 2 0 0 1 2 1.8L12 13.5 1 5.8A2 2 0 0 1 3 4zm-2 4.3V18a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8.3l-11 7.6z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  quote: <path fill="currentColor" strokeWidth="0" d="M2 5.500A2.500 2.500 0 0 1 4.500 3H8a2.500 2.500 0 0 1 2.500 2.500V14A6 6 0 0 1 4.500 20H4a1.300 1.300 0 0 1-1.300-1.300v-.9A1.300 1.300 0 0 1 4 16.500h.5A2.500 2.500 0 0 0 7 14v-1H4.500A2.500 2.500 0 0 1 2 10.500zM13.500 5.500A2.500 2.500 0 0 1 16 3h3.500A2.500 2.500 0 0 1 22 5.500V14a6 6 0 0 1-6 6h-.5a1.300 1.300 0 0 1-1.300-1.300v-.9a1.300 1.300 0 0 1 1.300-1.300h.5a2.500 2.500 0 0 0 2.500-2.500v-1H16a2.500 2.500 0 0 1-2.500-2.500z" />,
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  send: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />,
  droplet: <path d="M12 2.500S5 9.800 5 15a7 7 0 0 0 14 0c0-5.200-7-12.500-7-12.500z" />,
  shield: <path d="M12 2l8 3v6c0 5-3.400 9.300-8 11-4.600-1.700-8-6-8-11V5zM8.500 12l2.500 2.500 4.500-5" />,
  clock: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2" />,
  mail: (
    <>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <path d="M22 6l-10 7L2 6" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  X: <path d="M4 4h4.5l11.5 16h-4.5zM20 4L4 20" />,
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
    </>
  ),
};

export type IconName = keyof typeof paths;

/** Icons offered in the admin panel. */
export const contentIcons: IconName[] = ["cube", "layers", "ruler", "clipboard", "list", "folder", "pencil", "settings", "helmet", "wrench", "building", "key", "search", "bank", "home", "factory", "image", "eye", "sun", "megaphone", "grid", "users", "userCheck", "calendar", "globe", "file", "check", "phone", "mail", "pin", "zap", "droplet", "shield", "clock", "send", "compare"];

/** Names come from the admin panel, so an unknown one falls back to a check mark. */
type Props = { name: string; size?: number; strokeWidth?: number; className?: string };

export default function Icon({ name, size = 24, strokeWidth = 2.5, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name as IconName] ?? paths.check}
    </svg>
  );
}
