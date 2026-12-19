import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSiteSettings, getProducts } from "@/lib/content";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, products] = await Promise.all([getSiteSettings(), getProducts()]);

  const productLinks = products.map((p) => ({
    label: p.name,
    href: `/products#${p.slug}`,
    description: p.tagline,
  }));

  return (
    <>
      <Header productLinks={productLinks} />
      <main>{children}</main>
      <Footer social={settings.social} productLinks={productLinks} />
    </>
  );
}
