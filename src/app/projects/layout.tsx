import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      {children}
      <SiteFooter />
    </>
  );
}
