import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {/* pt-16 on mobile (no top bar), pt-[6.5rem] on md+ (top bar ~40px + navbar 64px) */}
      <main className="pt-16 md:pt-[6.5rem]">
        {children}
      </main>
      <Footer />
    </>
  );
}
