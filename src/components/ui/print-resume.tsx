'use client';

import { T } from '@/components/ui/language';


import { Printer } from 'lucide-react';

export function PrintResume() {
  return <button type="button" className="button button-primary" onClick={() => window.print()}><Printer size={18} aria-hidden /><T>{"Print Resume"}</T></button>;
}
