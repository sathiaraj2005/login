import "./globals.css";  // <-- this line is required!

export const metadata = {
  title: "Login",
  description: "Supabase Auth Example",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
