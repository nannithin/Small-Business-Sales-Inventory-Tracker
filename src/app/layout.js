import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar, { SidebarItem } from "@/components/sidebar";
import { BarChart3, LayoutDashboard, ListOrdered, Settings, ShoppingBasket } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Todo PWA",
  description: "A simple Todo app built with Next.js PWA",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#3b82f6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />


      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ fontFamily: "'Mona Sans', sans-serif" }} // ✅ Apply Mona Sans globally
      >
        <div className="flex min-h-screen w-full transition-all duration-300 ease-in-out">
          <Sidebar>
            <SidebarItem icon={<LayoutDashboard size={20} />} text={"Dashboard"} link="dashboard" active />
            <SidebarItem icon={<BarChart3 size={20} />} text={"Statistics"} link="" />
            <SidebarItem icon={<ShoppingBasket size={20} />} text={"Products"} link="products" />
            <SidebarItem icon={<ListOrdered size={20} />} text={"Orders"} />
            <SidebarItem icon={<Settings size={20} />} text={"Settings"} link="settings" />
          </Sidebar>
          {children}
        </div>

        
      </body>
    </html>
  );
}
