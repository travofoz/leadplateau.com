import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Lead Plateau - Premium Lead Generation Across All Channels",
  description: "Break through your growth plateau with premium lead generation. Form collection, inbound calls, SMS, email, PPC, social traffic, and hybrid campaigns that deliver qualified prospects.",
  keywords: ["Lead Generation", "Form Collection", "Inbound Calls", "SMS Marketing", "Email Campaigns", "PPC Traffic", "Social Media Leads", "RTB Calls", "Transfer Calls", "Hybrid Campaigns"],
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = 'dark';
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider defaultTheme="dark">
          <Toaster position="top-center" />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}