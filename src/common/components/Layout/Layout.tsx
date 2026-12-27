// src/common/components/Layout/Layout.tsx
import { Outlet, ScrollRestoration } from "react-router-dom";
import { CookieConsentBanner } from "@/common/components/GDPR/CookieConsentBanner";
import { Footer } from "@/common/components/Layout/Footer";
import { NavigationBar } from "@/common/components/Layout/NavigationBar";
import { StatusBar } from "@/features/status/components/StatusBar";

export const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <StatusBar />
      <NavigationBar />
      <main className="page-column flex grow flex-col pt-9 pb-20">
        <Outlet />
      </main>
      <Footer />
      <CookieConsentBanner />
      <ScrollRestoration />
    </div>
  );
};
