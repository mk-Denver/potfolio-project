'use client';

import Script from 'next/script';
import Link from 'next/link';
import { useEffect } from 'react';

export default function DonatePage() {
  useEffect(() => {
    function initBlinkWidget() {
      if (typeof window !== 'undefined' && typeof (window as any).BlinkPayButton !== 'undefined') {
        (window as any).BlinkPayButton.init({
          username: 'btcstoic',
          containerId: 'blink-pay-button-container',
          themeMode: 'dark',
          language: 'en',
          defaultAmount: 1000,
          supportedCurrencies: [
            { code: 'sats', name: 'sats', isCrypto: true },
            { code: 'USD', name: 'USD', isCrypto: false },
            { code: 'KES', name: 'KES', isCrypto: false },
            { code: 'ZAR', name: 'ZAR', isCrypto: false },
          ],
          debug: false,
        });
      } else {
        setTimeout(initBlinkWidget, 100);
      }
    }
    initBlinkWidget();
  }, []);

  return (
    <>
      <Script src="https://blinkbitcoin.github.io/donation-button.blink.sv/js/blink-pay-button.js" strategy="afterInteractive" />

      <section className="pageHeader">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">~/home</Link> / donate
          </p>
          <h1>Support my work</h1>
          <p className="pageLead">
            If my open-source contributions, protocol specs, or technical writing
            have been useful to you, consider supporting my work. Every bit helps
            keep the momentum going.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="donatePageOptions">
            <div className="donateOption">
              <h2>Sponsor on GitHub</h2>
              <p className="muted">
                Monthly or one-time sponsorship via GitHub Sponsors. Your support
                goes directly toward open-source protocol development and tooling.
              </p>
              <iframe
                src="https://github.com/sponsors/mk-Denver/button"
                title="Sponsor mk-Denver"
                height="32"
                width="114"
                style={{ border: 0, borderRadius: 6 }}
              />
            </div>

            <div className="donateOption">
              <h2>Donate Bitcoin (Lightning)</h2>
              <p className="muted">
                Send sats via the Lightning Network — fast, low-fee, and
                censorship-resistant. Select your preferred currency below.
              </p>
              <div id="blink-pay-button-container" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}