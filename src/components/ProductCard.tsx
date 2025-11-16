import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Star, Heart, Eye, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { useCart } from "@/hooks/use-cart";
import { CartItem } from "@/types/cart";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    slug: string;
    variants?: Array<{
      id: string;
      name: string;
      availableSizes: string[];
    }>;
  };
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      setIsLoading(true);
      
      // For the quick add to cart from the product card,
      // we'll use the first variant and size as default
      const defaultVariant = product.variants?.[0] || {
        id: 'default',
        name: 'Default',
        availableSizes: ['M']
      };
      
      const defaultSize = defaultVariant.availableSizes?.[0] || 'M';
      const variantId = defaultVariant.id || product.id;
      
      // Create a properly typed cart item without the quantity
      const cartItem: Omit<CartItem, 'quantity'> = {
        id: `${product.id}-${variantId}-${defaultSize}`,
        productId: product.id,
        variantId: variantId,
        name: product.title,
        variantName: defaultVariant.name || 'Default',
        price: product.price,
        image: product.images?.[0] || product.image || '',
        size: defaultSize,
        euSize: defaultSize
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Add the item to cart
      addItem(cartItem);
      toast.success(`${product.title} added to cart`);
    } catch (error) {
      toast.error('Failed to add item to cart');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    toast.success(!isFavorite ? 'Added to favorites' : 'Removed from favorites');
  };

  return (
    <motion.div 
      className="h-full"
      initial={false}
      animate={isHovered ? { y: -4 } : { y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    >
      <Link 
        to={`/products/${product.slug}`} 
        className="group block h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Card className="overflow-hidden transition-all duration-300 h-full flex flex-col bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/20 hover:shadow-deep hover:shadow-primary/5">
          <div className="relative overflow-hidden aspect-[3/4] bg-gray-50">
            {/* Product Image */}
            <motion.div 
              className="h-full w-full"
              animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <img
                src={product.images?.[0] || product.image}
                alt={product.title}
                className="object-cover w-full h-full transition-opacity duration-300"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = '/placeholder-shoe.jpg';
                }}
              />
            </motion.div>

            {/* Badge - New Arrival or Sale */}
            {product.isNew && (
              <div className="absolute top-3 left-3 bg-primary text-white text-xs font-medium px-2 py-1 rounded-full">
                New
              </div>
            )}

            {/* Quick Actions */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white hover:text-primary shadow-sm"
                onClick={toggleFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart 
                  className={cn(
                    'h-4 w-4',
                    isFavorite ? 'fill-current text-red-500' : 'text-gray-700'
                  )} 
                />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white hover:text-primary shadow-sm"
                aria-label="Quick view"
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>

            {/* Add to Cart Button */}
            <motion.div 
              className="absolute bottom-4 left-0 right-0 px-4"
              initial={{ opacity: 0, y: 10 }}
              animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.1 }}
            >
              <Button 
                variant="primary"
                size="sm" 
                className="w-full shadow-md hover:shadow-lg transform transition-all duration-300 hover:-translate-y-0.5"
                onClick={handleAddToCart}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </Button>
            </motion.div>
          </div>

          <CardContent className="p-4 flex-1 flex flex-col">
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-base group-hover:text-primary transition-colors truncate">
                  {product.title}
                </h3>
                {product.brand && (
                  <p className="text-xs text-muted-foreground mt-0.5">{product.brand}</p>
                )}
              </div>
              <div className="flex flex-col items-end">
                {product.compareAtPrice && (
                  <span className="text-xs text-muted-foreground line-through mr-1">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                )}
                <p className="font-semibold text-primary">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center mt-2 mb-1">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={cn(
                      'h-3.5 w-3.5',
                      star <= 4 ? 'text-yellow-400 fill-current' : 'text-gray-200 fill-current'
                    )} 
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground ml-1.5">(24)</span>
            </div>

            {product.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {product.description}
              </p>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="flex items-center gap-1.5 mt-2">
                {product.colors.slice(0, 4).map((color, index) => (
                  <div 
                    key={index}
                    className="h-3.5 w-3.5 rounded-full border border-border"
                    style={{ backgroundColor: color }}
                    aria-label={`Color option: ${color}`}
                  />
                ))}
                {product.colors.length > 4 && (
                  <span className="text-xs text-muted-foreground">
                    +{product.colors.length - 4} more
                  </span>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};
