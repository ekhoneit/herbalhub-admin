import "./globals.css";
import { Toaster } from "react-hot-toast";
import { PermissionProvider } from "@/context/PermissionProvider";
import { inter, manrope, hindSiliguriStyle } from "./fonts";

export async function generateMetadata() {
  let faviconUrl = "/herbalhub-favicon.png";
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const res = await fetch(`${apiUrl}/api/store-settings`, { next: { revalidate: 30 } });
    if (res.ok) {
      const data = await res.json();
      if (data?.data?.favicon) {
        faviconUrl = data.data.favicon;
      }
    }
  } catch (e) {
    // fallback to /herbalhub.png
  }

  return {
    title: "Herbalhub Admin Portal",
    description: "Herbalhub Ecommerce Management & Admin Dashboard",
    icons: {
      icon: faviconUrl,
      shortcut: faviconUrl,
      apple: faviconUrl,
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={hindSiliguriStyle}
        className={`${inter.variable} ${manrope.variable} antialiased font-sans`}
      >
        <PermissionProvider>
          {children}
          <Toaster
            toastOptions={{
              style: {
                background: "#102D50",
                color: "#FFFFFF",
                borderRadius: "10px",
              },
            }}
          />
        </PermissionProvider>
      </body>
    </html>
  );
}
