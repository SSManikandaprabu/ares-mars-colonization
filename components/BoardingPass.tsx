'use client';

import { useRef, useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { toPng } from 'html-to-image';
import { BRAND } from '@/content/copy';
import { ReservationPayload } from '@/lib/supabase';
import { Download, Share2, CheckCircle2 } from 'lucide-react';
import { audioManager } from '@/lib/audio';

interface BoardingPassProps {
  reservation: ReservationPayload;
}

export function BoardingPass({ reservation }: BoardingPassProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    const rawData = JSON.stringify({
      id: reservation.id,
      name: reservation.name,
      seat: reservation.seat_number,
      window: reservation.launch_window,
      site: reservation.site,
      issuer: 'ARES INTERPLANETARY CONSORTIUM',
    });

    QRCode.toDataURL(rawData, {
      width: 256,
      margin: 1,
      color: {
        dark: '#050505',
        light: '#E8E2D9',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error('QR code generation error:', err));
  }, [reservation]);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    audioManager.playClick();
    setIsDownloading(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#050505',
      });
      const link = document.createElement('a');
      link.download = `ARES-BOARDING-PASS-${reservation.id}.png`;
      link.href = dataUrl;
      link.click();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to export boarding pass image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-xl mx-auto my-6">
      {/* 1080x1350 Aspect Ratio Boarding Pass Card */}
      <div
        ref={cardRef}
        className="w-full bg-[#0A0A0A] border-2 border-mars-orange/60 text-bone p-8 sm:p-10 relative overflow-hidden shadow-2xl flex flex-col justify-between"
        style={{
          boxShadow: '0 25px 60px -15px rgba(255, 90, 31, 0.25)',
        }}
      >
        {/* Subtle Background Watermark Logo */}
        <div
          aria-hidden="true"
          className="absolute -right-8 -bottom-10 font-display text-9xl text-white/[0.03] select-none pointer-events-none"
        >
          {BRAND.name}
        </div>

        {/* Top Header */}
        <div className="flex items-center justify-between border-b-2 border-dashed border-white/20 pb-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl tracking-tighter text-bone">
              {BRAND.name}
            </span>
            <span className="w-2 h-2 rounded-full bg-mars-orange" />
          </div>
          <div className="text-right">
            <span className="text-[9px] font-mono tracking-widest text-mars-orange uppercase block">
              OFFICIAL EXPEDITION MANIFEST
            </span>
            <span className="font-mono text-sm font-bold text-bone">
              {reservation.id}
            </span>
          </div>
        </div>

        {/* Passenger Primary Details */}
        <div className="my-8 space-y-6">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-bone/40 uppercase block">
              PASSENGER / COLONIST NAME
            </span>
            <span className="font-display text-3xl sm:text-4xl tracking-tight text-bone uppercase">
              {reservation.name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-5">
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                SEAT ALLOCATION
              </span>
              <span className="font-display text-3xl text-mars-orange tracking-tight">
                {reservation.seat_number || '14A'}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                LAUNCH WINDOW
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-bone">
                {reservation.launch_window || 'OCT 2028'}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                CABIN CLASS
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-mars-gold uppercase">
                {reservation.seat_class}
              </span>
            </div>
          </div>

          <div>
            <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
              PRIMARY TOUCHDOWN SECTOR
            </span>
            <span className="font-mono text-base sm:text-lg font-bold text-bone uppercase">
              {reservation.site}
            </span>
          </div>
        </div>

        {/* Bottom Section: QR Code + Barcode + Security Seal */}
        <div className="pt-6 border-t-2 border-dashed border-white/20 flex items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[9px] font-mono tracking-widest text-bone/50 uppercase block">
              ISSUING AUTHORITY: ARES DEEP-SPACE DOCK
            </span>
            <div className="text-[8px] font-mono text-bone/40 uppercase tracking-widest">
              {'VALID FOR HUMAN CARRIER FLIGHT // TMI-04 // NON-TRANSFERABLE'}
            </div>
            {/* Simulated barcode */}
            <div className="flex items-center gap-1 mt-3 h-7 opacity-75">
              {[4, 2, 6, 2, 8, 3, 5, 2, 7, 4, 2, 6, 3, 5, 2, 8, 4, 3, 6, 2].map(
                (w, idx) => (
                  <span
                    key={idx}
                    className="h-full bg-bone"
                    style={{ width: `${w}px` }}
                  />
                )
              )}
            </div>
          </div>

          {/* QR Code Container */}
          {qrDataUrl && (
            <div className="p-2 bg-bone border border-white/30 rounded-none shrink-0 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt="Reservation Verification QR Code"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
              />
            </div>
          )}
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center justify-center gap-4 w-full">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          data-interactive="true"
          className="flex items-center gap-2 px-6 py-3 bg-mars-orange hover:bg-mars-orange/90 text-void font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-glow"
        >
          {downloadSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>SAVED TO DEVICE</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'EXPORTING...' : 'DOWNLOAD BOARDING PASS (PNG)'}</span>
            </>
          )}
        </button>

        <button
          onClick={() => {
            audioManager.playClick();
            if (navigator.share) {
              navigator.share({
                title: 'My ARES Mars Boarding Pass',
                text: `I just reserved my seat on the ARES Mars Colonization Manifest! Seat: ${reservation.seat_number}.`,
                url: window.location.href,
              }).catch(() => {});
            } else {
              navigator.clipboard.writeText(window.location.href);
              alert('Expedition link copied to clipboard!');
            }
          }}
          data-interactive="true"
          className="flex items-center gap-2 px-6 py-3 bg-void border border-white/20 hover:border-mars-orange text-bone font-mono text-xs font-bold tracking-widest uppercase transition-colors"
        >
          <Share2 className="w-4 h-4 text-mars-gold" />
          <span>SHARE MANIFEST</span>
        </button>
      </div>
    </div>
  );
}
