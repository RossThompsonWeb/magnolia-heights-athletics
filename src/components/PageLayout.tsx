import { AlertBar } from "@/components/AlertBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AlertBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
