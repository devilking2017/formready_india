/**
 * ═══════════════════════════ GOOGLE ADSENSE (your account) ═══════════════════════════
 * Publisher ID : ca-pub-6229580249585372   (set below as ADSENSE_CLIENT, bottom of this file)
 *
 * Your three AdSense snippets are installed like this:
 *   1) <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6229580249585372" crossorigin="anonymous"></script>
 *      -> in  index.html  (inside <head>)
 *   2) <meta name="google-adsense-account" content="ca-pub-6229580249585372">
 *      -> in  index.html  (inside <head>)
 *   3) google.com, pub-6229580249585372, DIRECT, f08c47fec0942fa0
 *      -> in  public/ads.txt   (opens at https://YOUR-DOMAIN/ads.txt)
 *
 * WHERE TO ADD YOUR ADSENSE AD UNIT ID:  scroll to the section "GOOGLE ADSENSE" at the
 * bottom of this file and paste the numeric slot ID into ADSENSE_DEFAULT_SLOT.
 *
 * The Adsterra settings below stay saved but are switched OFF (ADS_ENABLED = false), so
 * AdSense is the only network shown. Set ADS_ENABLED = true to use Adsterra instead.
 * ═══════════════════════════════════════════════════════════════════════════════════════
 */

/**
 * ADSTERRA / AD CONFIGURATION  (the ONLY file you need to edit for ads)
 *
 * Everything is EMPTY by default. An ad shows (or an ad script loads) only when you
 * paste your own verified code/link from the Adsterra dashboard into the matching
 * field below. Nothing is invented here.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * 1) BANNER / NATIVE UNITS   -> `adUnits`
 *    Paste the FULL embed code Adsterra gives you (the <script>… and, for native,
 *    the <div id="container-…"> too) into `html` of the matching size.
 *    Formats: 728x90, 468x60, 320x50, 300x250, 160x600, 160x300 and Native Banner.
 *
 * 2) WHERE EACH UNIT SHOWS   -> `adPlacements`
 *    Maps each place on the site (home, tools page, tool page, guides, footer, side
 *    rails) to a desktop unit and a mobile unit. Edit freely. The same unit is never
 *    shown twice on one page, so no duplicate scripts are loaded.
 *
 * 3) POPUNDER + SOCIAL BAR   -> `scriptAds`
 *    Paste only the script address (the value of src="…") into `src`.
 *    For customer comfort they load ONLY on the pages listed in `scriptAdPaths`
 *    (guides and About). They never load on the Home page, the tools list or any
 *    tool page, so uploads and downloads are never interrupted.
 *
 * 4) SMARTLINK               -> `smartlink`
 *    Paste your Smartlink URL. It is shown only as a clearly labelled "Sponsored"
 *    link on content pages. It is never opened automatically and never attached to
 *    a Download / Upload button.
 * ─────────────────────────────────────────────────────────────────────────────
 * Tip: also set frequency capping for Popunder / Social Bar in the Adsterra
 * dashboard (for example 1 per visitor per 24 hours) to keep visitors comfortable.
 * Adsterra approval and earnings are decided by Adsterra, not by this project.
 */

/**
 * ADSTERRA master switch.
 *   false = Adsterra OFF (Google AdSense only)   <- current
 *   true  = Adsterra ON  (AdSense manual units are replaced by Adsterra banners)
 */
export const ADS_ENABLED = false;

// ───────────────────────── 1) Banner & native units ─────────────────────────

export type UnitKey =
  | 'banner728x90'
  | 'banner468x60'
  | 'banner320x50'
  | 'banner300x250'
  | 'banner160x600'
  | 'banner160x300'
  | 'nativeBanner';

export interface AdUnit {
  /** px, or 'fluid' to use the full available width. */
  width: number | 'fluid';
  height: number;
  /** Full embed code from Adsterra. Empty = unit is off. */
  html: string;
}

export const adUnits: Record<UnitKey, AdUnit> = {
  banner728x90: { width: 728, height: 90, html: `
<script>
  atOptions = {
    'key' : '1ae6789d9ed3bce4d2bdb7e6c4846830',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/1ae6789d9ed3bce4d2bdb7e6c4846830"></script>
` }, // PASTE Banner 728x90 code
  banner468x60: { width: 468, height: 60, html: `
<script>
  atOptions = {
    'key' : 'd16838f325a4519cf97101415b44cdd0',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/d16838f325a4519cf97101415b44cdd0"></script>
` }, // PASTE Banner 468x60 code
  banner320x50: { width: 320, height: 50, html: `
<script>
  atOptions = {
    'key' : 'd0d951b7f1dc2014a73075c32eb7b4f2',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/d0d951b7f1dc2014a73075c32eb7b4f2"></script>
` }, // PASTE Banner 320x50 code
  banner300x250: { width: 300, height: 250, html: `
<script>
  atOptions = {
    'key' : '99d080f8fef05a19f3c191d249bc2f1f',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/99d080f8fef05a19f3c191d249bc2f1f"></script>
` }, // PASTE Banner 300x250 code
  banner160x600: { width: 160, height: 600, html: `
<script>
  atOptions = {
    'key' : '306b08aa66e0883ad430c96dadec07df',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/306b08aa66e0883ad430c96dadec07df"></script>
` }, // PASTE Banner 160x600 code
  banner160x300: { width: 160, height: 300, html: `
<script>
  atOptions = {
    'key' : 'e9ea260fa379bdda0e81e15571cefc1b',
    'format' : 'iframe',
    'height' : 300,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/e9ea260fa379bdda0e81e15571cefc1b"></script>
` }, // PASTE Banner 160x300 code
  // Native Banner: paste the script AND its container <div> exactly as given.
  nativeBanner: { width: 'fluid', height: 280, html: `
<script async="async" data-cfasync="false" src="https://pl32272559.profitableratecpmnetwork.com/c31dabe1511d0f872bf43feff2c4c093/invoke.js"></script>
<div id="container-c31dabe1511d0f872bf43feff2c4c093"></div>
` }, // PASTE Native Banner code
};

// ───────────────────────── 2) Placements ─────────────────────────

export type AdSlotId =
  | 'homeBanner'
  | 'homeContent'
  | 'toolsPage'
  | 'toolPage'
  | 'blogInContent'
  | 'footerBanner'
  | 'sideTall'
  | 'sideMedium';

export interface Placement {
  /** Unit used when the screen is at least `minWidth` px wide. */
  desktop: UnitKey;
  /** Unit used on smaller screens. null = nothing on phones. */
  mobile: UnitKey | null;
  /** Screen width (px) where `desktop` starts. Default 768. */
  minWidth?: number;
}

export const adPlacements: Record<AdSlotId, Placement> = {
  homeBanner: { desktop: 'banner728x90', mobile: 'banner320x50' }, // top of Home
  homeContent: { desktop: 'nativeBanner', mobile: 'banner300x250' }, // middle of Home
  toolsPage: { desktop: 'banner300x250', mobile: 'banner300x250' }, // All Tools page
  toolPage: { desktop: 'banner728x90', mobile: 'banner300x250' }, // below each tool box
  blogInContent: { desktop: 'nativeBanner', mobile: 'banner300x250' }, // inside guides
  footerBanner: { desktop: 'banner468x60', mobile: 'banner320x50' }, // every page footer
  sideTall: { desktop: 'banner160x600', mobile: null, minWidth: 1180 }, // right rail (wide screens)
  sideMedium: { desktop: 'banner160x300', mobile: null, minWidth: 1180 }, // right rail (wide screens)
};

// ───────────────────────── 3) Popunder & Social Bar ─────────────────────────

export interface ScriptAd {
  /** Script address only, e.g. "//pl12345678.example.com/ab/cd/ef/abcdef.js". Empty = off. */
  src: string;
}

export const scriptAds: { popunder: ScriptAd; socialBar: ScriptAd } = {
  popunder: { src: '<script data-cfasync="false" src="https://abscloud.org/1/c77933624c5feb18c0db233b7fb7b3f6"></script>' }, // PASTE Popunder script address
  socialBar: { src: '<script data-cfasync="false" src="https://bauval.org/14/ca5956f680176ecc3348298bf0e85da2"></script>' }, // PASTE Social Bar script address
};

/**
 * Popunder and Social Bar load ONLY on pages whose address starts with one of these.
 * Home, All Tools and every tool page are deliberately NOT listed.
 */
export const scriptAdPaths: string[] = ['/guides', '/about'];

/** If true, the popunder script is loaded at most once per browser session. */
export const POPUNDER_ONCE_PER_SESSION = true;

// ───────────────────────── 4) Smartlink ─────────────────────────

export const smartlink = {
  /** PASTE your Smartlink URL. Empty = off. */
  url: 'https://araplhn.org/4/ae13eec080c799a98de5ce47cc159da5',
  /** Link text shown to visitors (clearly labelled Sponsored). */
  textEn: 'Visit Now: see a recommended offer',
  textHi: 'प्रायोजित: एक सुझाया गया ऑफ़र देखें',
};

// ───────────────────────── GOOGLE ADSENSE ─────────────────────────
// The AdSense script + meta tag are already in index.html and ads.txt is in public/.
// To show manual ad units: in AdSense create "Display ads" units (responsive) and paste
// each unit's numeric slot ID (data-ad-slot="1234567890") below. Empty = not shown.
// You MAY paste the same slot ID in several places, or create 3-4 different units.
// For an "In-article" unit set format: 'fluid' and layout: 'in-article'.

export const ADSENSE_ENABLED = true;
export const ADSENSE_CLIENT = 'ca-pub-6229580249585372';

/** PASTE your AdSense ad unit slot ID here (digits only), e.g. '1234567890'.
 *  Every place below that has an empty `slot` uses this one. */
export const ADSENSE_DEFAULT_SLOT = '6848585462';

export type GoogleSlotId =
  | 'homeTop'
  | 'homeMiddle'
  | 'homeBottom'
  | 'toolBelow'
  | 'toolContent'
  | 'toolBottom'
  | 'guideMiddle'
  | 'guideBottom'
  | 'sideRail';

export interface GoogleSlot {
  /** Own slot ID for this place. Empty = use ADSENSE_DEFAULT_SLOT. */
  slot: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'vertical' | 'horizontal';
  /** e.g. 'in-article' (use with format 'fluid'). */
  layout?: string;
  /** Show only on screens at least this wide (px). */
  minWidth?: number;
}

export const adsenseSlots: Record<GoogleSlotId, GoogleSlot> = {
  homeTop: { slot: '' }, // Home: under hero
  homeMiddle: { slot: '' }, // Home: between tools and "How to use"
  homeBottom: { slot: '' }, // Home: after guides
  toolBelow: { slot: '' }, // Tool pages: BELOW the tool box (never beside buttons)
  toolContent: { slot: '' }, // Tool pages: between explanation and FAQ
  toolBottom: { slot: '' }, // Tool pages: end of content
  guideMiddle: { slot: '' }, // Guides: inside the article
  guideBottom: { slot: '' }, // Guides: end of article
  sideRail: { slot: '', format: 'vertical', minWidth: 1180 }, // wide screens, beside text content
};
