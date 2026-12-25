import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
export default function NotFound() {
  return (
    <>
    <Navigation />
    <main className="not-found section-pad" id="main">
      <span className="eyebrow">404 / Off the map</span>
      <h1>
        This path is
        <br />
        unexplored.
      </h1>
      <a className="button" href="/">
        Back to the portfolio ↗
      </a>
    </main>
    <SiteFooter />
    </>
  );
}
