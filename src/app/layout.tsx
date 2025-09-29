import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Student Portal",
  description: "Admission portal for school applicants",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Makes site scale properly on mobile */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        suppressHydrationWarning={true}
        className="bg-gray-100 min-h-screen flex flex-col"
      >
        <main className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
