'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';
import {
  QrCode,
  Download,
  Copy,
  Check,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';

type SipTransport = 'UDP' | 'TCP' | 'TLS';

export default function QrToolPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [displayName, setDisplayName] = useState('Front Desk');
  const [user, setUser] = useState('101');
  const [domain, setDomain] = useState('pbx.telestacktech.com');
  const [password, setPassword] = useState('sip-extension-secret');
  const [transport, setTransport] = useState<SipTransport>('UDP');
  const [port, setPort] = useState('5060');
  const [outboundProxy, setOutboundProxy] = useState('');
  const [natEnabled, setNatEnabled] = useState(true);
  const [copied, setCopied] = useState(false);
  const [qrError, setQrError] = useState<string | null>(null);

  const handleTransportChange = (nextTransport: SipTransport) => {
    setTransport(nextTransport);
    if (nextTransport === 'TLS' && (port === '5060' || port === '')) {
      setPort('5061');
    } else if (nextTransport !== 'TLS' && (port === '5061' || port === '')) {
      setPort('5060');
    }
  };

  const payload = useMemo(() => {
    const parsedPort = Number.parseInt(port, 10);
    return {
      displayName: displayName.trim(),
      user: user.trim(),
      domain: domain.trim(),
      password,
      transport,
      port: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 5060,
      outboundProxy: outboundProxy.trim(),
      natEnabled,
    };
  }, [displayName, user, domain, password, transport, port, outboundProxy, natEnabled]);

  const payloadJson = useMemo(() => JSON.stringify(payload, null, 2), [payload]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    QRCode.toCanvas(
      canvas,
      JSON.stringify(payload),
      {
        width: 260,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#070B16',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (err) {
          setQrError('Unable to encode QR payload.');
        } else {
          setQrError(null);
        }
      },
    );
  }, [payload]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `sip-qr-${user.trim() || 'extension'}.png`;
    link.click();
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(payloadJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-tech-grid min-h-[calc(100vh-140px)] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to TeleStack Home
            </Link>
            <h1 className="mt-2 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              <QrCode className="h-7 w-7 text-brand dark:text-brand-light" />
              SIP Softphone QR Provisioning Tool
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Generate instant scan-to-login provisioning QR codes compatible
              with TeleStack white-label Android &amp; iOS SIP apps.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            100% Client-Side &mdash; Passwords Never Leave Your Browser
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0C1324] dark:shadow-xl lg:col-span-7">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">
              Extension &amp; PBX Parameters
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="qr-display-name"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Caller Display Name
                </label>
                <input
                  id="qr-display-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="qr-user"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  SIP Extension / Username *
                </label>
                <input
                  id="qr-user"
                  type="text"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="qr-domain"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  PBX Host / Domain *
                </label>
                <input
                  id="qr-domain"
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="qr-password"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  SIP Secret / Password *
                </label>
                <input
                  id="qr-password"
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="qr-transport"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Transport Protocol
                </label>
                <select
                  id="qr-transport"
                  value={transport}
                  onChange={(e) =>
                    handleTransportChange(e.target.value as SipTransport)
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="UDP">UDP (Standard 5060)</option>
                  <option value="TCP">TCP (5060)</option>
                  <option value="TLS">TLS Encrypted (5061)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="qr-port"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  SIP Port
                </label>
                <input
                  id="qr-port"
                  type="number"
                  min={1}
                  max={65535}
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="qr-proxy"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Outbound Proxy (Optional)
              </label>
              <input
                id="qr-proxy"
                type="text"
                value={outboundProxy}
                onChange={(e) => setOutboundProxy(e.target.value)}
                placeholder="sip:proxy.yourcompany.com:5060"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={natEnabled}
                onChange={(e) => setNatEnabled(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 bg-white text-brand focus:ring-brand dark:border-slate-600 dark:bg-slate-950"
              />
              Enable STUN / ICE NAT Traversal
            </label>

            {/* JSON Preview */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  JSON Provisioning Payload
                </span>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline dark:text-brand-light"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy JSON
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200 dark:border-slate-800">
                {payloadJson}
              </pre>
            </div>
          </div>

          {/* QR Output Column */}
          <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-[#0C1324] dark:shadow-xl lg:col-span-5">
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand uppercase dark:text-brand-light">
                Scan With TeleStack Softphone
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
                {displayName.trim() || 'Extension'}{' '}
                <span className="font-mono text-brand dark:text-brand-light">
                  ({user.trim() || '---'})
                </span>
              </h2>
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                {domain.trim() || 'pbx.yourcompany.com'} &middot; {transport}:{port || '5060'}
              </p>
            </div>

            <div className="my-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-md dark:border-transparent">
              <canvas ref={canvasRef} className="block" />
            </div>

            {qrError && (
              <p className="mb-4 text-xs text-rose-500">{qrError}</p>
            )}

            <div className="w-full space-y-3">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand dark:bg-brand dark:hover:bg-brand-dark"
              >
                <Download className="h-4 w-4" />
                Download QR PNG
              </button>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Open your white-label app &rarr;{' '}
                <strong className="text-slate-900 dark:text-slate-200">
                  Scan QR Login
                </strong>{' '}
                &rarr; point the camera here to provision credentials immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
