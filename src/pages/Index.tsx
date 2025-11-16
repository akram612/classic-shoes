import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { useEffect, useMemo } from 'react';
import { getProductBySlug, getRelatedProducts, getFeaturedProducts, getNewArrivals, getProductsOnSale } from '@/data/products';

interface IndexProps {
  filter?: 'new' | 'sale';
  scrollTo?: string;
}

export default function Index({ filter, scrollTo }: IndexProps) {
  // Scroll to section if scrollTo prop is provided
  useEffect(() => {
    if (scrollTo) {
      const element = document.getElementById(scrollTo);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [scrollTo]);

  // Filter products based on the filter prop
  const filteredProducts = useMemo(() => {
    if (filter === 'new') {
      return getNewArrivals();
    } else if (filter === 'sale') {
      return getProductsOnSale();
    }
    return getFeaturedProducts();
  }, [filter]);

  return (
    <div className="min-h-screen bg-subtle-gradient">
      <Header />
      <Hero />
      <ProductGrid />
      
      <footer className="border-t bg-card mt-20">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif font-bold text-lg mb-4">Heritage Shoes</h3>
              <p className="text-sm text-muted-foreground">
                Crafting timeless footwear since tradition meets innovation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#collection" className="hover:text-primary transition-colors">Collection</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Care Instructions</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Heritage Shoes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
