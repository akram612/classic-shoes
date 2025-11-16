import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-shoes.jpg";

export const Hero = () => {
  const scrollToCollection = () => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Classic leather shoes" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-2xl">
          <h2 className="text-6xl md:text-7xl font-serif font-bold tracking-tight mb-6 text-balance">
            Timeless Elegance, Modern Craftsmanship
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance">
            Discover our collection of handcrafted classic shoes, where traditional techniques meet contemporary design.
          </p>
          <Button 
            size="lg" 
            className="text-lg px-8 shadow-leather"
            onClick={scrollToCollection}
          >
            Explore Collection
          </Button>
        </div>
      </div>
    </section>
  );
};
