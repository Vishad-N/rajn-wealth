'use client';
import { useEffect } from 'react';
import { mountLanding } from '@/lib/landing/mount';

/** Brings the server-rendered landing markup to life, and tears everything down on navigation. */
export default function LandingEngine() {
  useEffect(() => mountLanding(), []);
  return <div className="tip" id="tip" role="tooltip" />;
}
