'use client';

import { ThemeProvider } from './theme-provider';
import { SmoothScroll } from './smooth-scroll';
import { Toaster } from '@/components/ui/sonner';

/**
 * Root client providers: theme (dark/light/system) + Lenis smooth scroll +
 * toast notifications. Mounted once in the root layout.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <SmoothScroll>{children}</SmoothScroll>
      <Toaster />
    </ThemeProvider>
  );
}
