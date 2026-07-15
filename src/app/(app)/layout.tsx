import AppShell from "@/src/components/AppShell";

// Routes in the (app) group render inside the responsive app shell (top nav /
// mobile tab bar). The landing page at `/` lives outside this group and has its
// own chrome.
export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
