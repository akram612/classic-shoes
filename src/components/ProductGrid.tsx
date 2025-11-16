import { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { products } from "@/data/products";

export const ProductGrid = () => {
  // No loading state needed since we're using local data
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <h3 className="text-2xl font-serif font-semibold mb-2">No products found</h3>
        <p className="text-muted-foreground">
          Our collection is currently empty. Please check back soon!
        </p>
      </div>
    );
  }

  return (
    <section id="collection" className="py-20">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4">
          Our Collection
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Each pair is crafted with precision and care, combining the finest materials with time-honored techniques.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                id: product.id,
                title: product.name,
                description: product.description,
                price: product.variants[0].price,
                image: product.variants[0].image,
                slug: product.slug,
                variants: product.variants
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
