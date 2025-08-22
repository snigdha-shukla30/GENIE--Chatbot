
import './globals.css'

// import { ThemeProvider } from "./theme-provider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground">
        {/* <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}> */}
          {children}
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}





