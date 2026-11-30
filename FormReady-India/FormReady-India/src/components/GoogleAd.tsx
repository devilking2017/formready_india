import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, ADSENSE_DEFAULT_SLOT, ADSENSE_ENABLED, adsenseSlots, type GoogleSlotId } from '../config/ads';
import { useMinWidth } from '../lib/hooks';
import { useLang } from '../i18n';

/**
 * Google AdSense manual ad unit. Renders nothing until a slot ID is set in
 * src/config/ads.ts. Placed below/away from tool buttons, never as part of them.
 */
export default function GoogleAd({ id }: { id: GoogleSlotId }) {
  const { tr } = useLang();
  const cfg = adsenseSlots[id];
  const wide = useMinWidth(cfg.minWidth ?? 0);
  const ref = useRef<HTMLModElement>(null);
  const slot = (cfg.slot || ADSENSE_DEFAULT_SLOT).trim();
  const active = ADSENSE_ENABLED && slot !== '' && wide;

  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el || el.getAttribute('data-adsbygoogle-status')) return; // already filled (e.g. StrictMode)
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or script not loaded: show nothing */
    }
  }, [active]);

  if (!active) return null;
  return (
    <aside className="g-ad" aria-label={tr('Advertisement', 'विज्ञापन')}>
      <span className="ad-label">{tr('Advertisement', 'विज्ञापन')}</span>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={cfg.format ?? 'auto'}
        data-ad-layout={cfg.layout}
        data-full-width-responsive={cfg.format === 'vertical' ? undefined : 'true'}
      />
    </aside>
  );
}
