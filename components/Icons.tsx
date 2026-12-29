/** छोटे line icons। सब एक ही जगह ताकि दोहराव न हो। */

const S = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconMenu = () => (
  <svg {...S} aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
);

export const IconSearch = () => (
  <svg {...S} aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
);

export const IconPhone = () => (
  <svg {...S} aria-hidden="true">
    <path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3z" />
  </svg>
);

export const IconWhatsApp = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.4-.2-2.6.7.7-2.5-.3-.4A8 8 0 0 1 12 4z" />
    <path d="M8.8 6.95c-.23-.5-.46-.51-.69-.52h-.58c-.2 0-.54.08-.82.38-.28.31-1.07 1.05-1.07 2.54s1.1 2.95 1.25 3.15c.15.2 2.14 3.27 5.19 4.58.72.31 1.29.49 1.73.63.73.23 1.39.2 1.91.12.58-.09 1.8-.74 2.06-1.45.25-.71.25-1.32.18-1.45-.08-.13-.28-.2-.59-.35l-2.1-1c-.28-.11-.48-.16-.68.15-.21.3-.79.99-.97 1.2-.17.2-.35.22-.66.07a8.3 8.3 0 0 1-2.46-1.52 9.27 9.27 0 0 1-1.7-2.12c-.18-.3-.02-.47.13-.62l.46-.54c.14-.18.2-.31.3-.51.11-.2.05-.38-.02-.54z" transform="translate(2.4 2.4) scale(.8)" />
  </svg>
);

export const IconPin = () => (
  <svg {...S} aria-hidden="true">
    <path d="M12 21.5s-7-5.6-7-11.2a7 7 0 1 1 14 0c0 5.6-7 11.2-7 11.2z" /><circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const IconGrid = () => (
  <svg {...S} aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export const IconPost = () => (
  <svg {...S} aria-hidden="true">
    <path d="M4 5h11a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2z" />
    <path d="M17 9h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" /><path d="M7 9h6M7 12h6M7 15h4" />
  </svg>
);

export const IconTool = () => (
  <svg {...S} width={16} height={16} aria-hidden="true">
    <path d="M14.5 6.5a4 4 0 0 1 5.2 5.2L9.4 22a2.3 2.3 0 0 1-3.3-3.3z" /><path d="M4 4l3.5 3.5M2.5 8.5L6 5" />
  </svg>
);

export const IconHome = () => (
  <svg {...S} aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21H3z" /><path d="M9 21v-6h6v6" /></svg>
);

export const IconArrow = ({ size = 14 }: { size?: number }) => (
  <svg {...S} className="mw-icon-arrow" width={size} height={size} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const IconChevL = () => (
  <svg {...S} width={16} height={16} aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
);

export const IconChevR = () => (
  <svg {...S} width={16} height={16} aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
);

export const IconPause = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />
  </svg>
);

export const IconPlay = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
);

export const IconYouTube = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23 12s0-3.6-.5-5.3a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.7a2.8 2.8 0 0 0-2 2C1 8.4 1 12 1 12s0 3.6.5 5.3a2.8 2.8 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.7a2.8 2.8 0 0 0 2-2C23 15.6 23 12 23 12zM9.8 15.4V8.6l5.9 3.4z" />
  </svg>
);

export const IconInstagram = () => (
  <svg {...S} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFacebook = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
  </svg>
);

/** Share — phone की अपनी "भेजिए" वाली list खोलने के लिए। */
export const IconShare = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" />
    <path d="M8.4 10.8 15.7 6.4M8.4 13.2l7.3 4.4" />
  </svg>
);

/** Link — पता copy करने के लिए। */
export const IconLink = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 13.5a4 4 0 0 0 5.7.3l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.5 1.5" />
    <path d="M14 10.5a4 4 0 0 0-5.7-.3l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.5-1.5" />
  </svg>
);

/** सही का निशान — copy हो जाने पर। */
export const IconCheck = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/** तारीख़ — byline के लिए। */
export const IconCal = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="16" rx="3" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

/** घड़ी — पढ़ने में कितना समय लगेगा। */
export const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 7.2V12l3.2 2" />
  </svg>
);

/** सूची — कितने हिस्से हैं। */
export const IconList = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />
  </svg>
);
