import { Footer } from '@/components/footer';
import { PublicHome } from '@/components/sections/public-home';

export default function HomePage() {
  // Pin the homepage (and its token-driven Footer) to the light editorial
  // canvas so the warm-peach design reads as one piece regardless of theme.
  return (
    <div className="theme-public-light bg-background text-foreground">
      <PublicHome />
      <Footer />
    </div>
  );
}
