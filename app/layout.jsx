import { Geist, Geist_Mono } from "next/font/google";
import Providers from "../components/Providers";
import Link from 'next/link'
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Handicraft Marketplace",
  description: "Platform for tribal artisans to sell their handcrafted items",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Providers>
          <div className="flex-1">
            {children}
          </div>
          <footer className="bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
              <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                <div className="space-y-8 xl:col-span-1">
                  <div className="flex items-center">
                    <span className="text-xl font-bold">Handicraft Marketplace</span>
                  </div>
                  <p className="text-gray-400 text-base">
                    Connecting tribal artisans with customers worldwide, preserving traditional crafts and supporting communities.
                  </p>
                </div>
                <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                  <div className="md:grid md:grid-cols-2 md:gap-8">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                        Platform
                      </h3>
                      <ul className="mt-4 space-y-4">
                        <li>
                          <Link href="/products" className="text-base text-gray-300 hover:text-white">
                            Browse Products
                          </Link>
                        </li>
                        <li>
                          <Link href="/dashboard" className="text-base text-gray-300 hover:text-white">
                            Dashboard
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="mt-12 md:mt-0">
                      <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                        Support
                      </h3>
                      <ul className="mt-4 space-y-4">
                        <li>
                          <a href="#" className="text-base text-gray-300 hover:text-white">
                            Help Center
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-base text-gray-300 hover:text-white">
                            Contact Us
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-12 border-t border-gray-700 pt-8">
                <p className="text-base text-gray-400 xl:text-center">
                  &copy; 2024 Handicraft Marketplace. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
