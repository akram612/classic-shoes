import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProductBySlug, getRelatedProducts } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowLeft, Heart, Share2, RefreshCw } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/hooks/use-cart';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  const product = getProductBySlug(slug || '');
  const relatedProducts = product ? getRelatedProducts(product.id, product.category) : [];
  const variant = product?.variants[selectedVariant];

  // Map US sizes to EU sizes
  const sizeMap: { [key: string]: string } = {
    '7': '40',
    '7.5': '40.5',
    '8': '41',
    '8.5': '42',
    '9': '42.5',
    '9.5': '43',
    '10': '44',
    '10.5': '44.5',
    '11': '45',
    '11.5': '45.5',
    '12': '46',
    '12.5': '47',
    '13': '48',
  };

  useEffect(() => {
    // Reset selected size when variant changes
    setSelectedSize('');
  }, [selectedVariant]);

  if (!product || !variant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-semibold mb-2">Product not found</h2>
          <Button onClick={() => navigate('/')} className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    
    setIsAddingToCart(true);
    
    // Create the cart item without the quantity first
    const cartItem = {
      id: `${product.id}-${variant.id}-${selectedSize}`,
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      variantName: variant.name,
      price: variant.price,
      image: variant.image,
      size: selectedSize,
      euSize: sizeMap[selectedSize] || selectedSize
    };
    
    // Add the item to cart with the specified quantity
    for (let i = 0; i < quantity; i++) {
      addItem(cartItem);
    }
    
    toast.success(`${quantity} ${quantity > 1 ? 'items' : 'item'} added to cart`);
    setIsAddingToCart(false);
    setQuantity(1); // Reset quantity after adding to cart
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back to shop
        </Button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square w-full bg-gray-50 rounded-lg overflow-hidden">
              <img 
                src={variant.image} 
                alt={`${product.name} - ${variant.name}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.variants.map((v, i) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(i)}
                  className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 ${selectedVariant === i ? 'border-primary' : 'border-transparent'}`}
                  title={v.name}
                >
                  <img 
                    src={v.image} 
                    alt={v.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span>{product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
              <span>•</span>
              <span>SKU: {product.id.toUpperCase()}-{variant.id.split('-')[1]}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
              {product.name} - {variant.name}
            </h1>
            
            <p className="text-2xl font-medium text-foreground mb-6">
              ${variant.price.toFixed(2)}
            </p>
            
            <p className="text-muted-foreground mb-8">
              {product.description}
            </p>
            
            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">Select Size (EU)</h3>
                <button className="text-sm text-primary hover:underline">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {variant.availableSizes.map((size) => {
                  const euSize = sizeMap[size] || size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 flex flex-col items-center justify-center border rounded-md transition-colors text-sm ${
                        selectedSize === size
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'hover:border-foreground/20'
                      }`}
                      title={`EU ${euSize} (US ${size})`}
                    >
                      <span className="font-medium">{euSize}</span>
                      <span className="text-xs opacity-70">EU</span>
                    </button>
                  );
                })}
              </div>
              {selectedSize && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Selected: EU {sizeMap[selectedSize] || selectedSize} (US {selectedSize})
                </p>
              )}
            </div>
            
            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border rounded-md overflow-hidden">
                <Button 
                  variant="ghost" 
                  size="lg" 
                  className="h-14 w-14 text-xl"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="lg" 
                  className="h-14 w-14 text-xl"
                  onClick={() => setQuantity(prev => prev + 1)}
                >
                  +
                </Button>
              </div>
              <Button 
                size="lg" 
                className="flex-1 h-14 text-lg"
                onClick={handleAddToCart}
                disabled={isAddingToCart || !selectedSize}
              >
                {isAddingToCart ? (
                  <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <ShoppingCart className="mr-2 h-5 w-5" />
                )}
                Add to Cart
              </Button>
              <Button variant="outline" size="lg" className="h-14 w-14 p-0">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Add to wishlist</span>
              </Button>
            </div>
            
            {/* Product Actions */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <button className="flex items-center gap-1 hover:text-foreground">
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center gap-1 hover:text-foreground">
                <RefreshCw className="h-4 w-4" />
                <span>30-day returns</span>
              </button>
            </div>
            
            {/* Product Tabs */}
            <Tabs defaultValue="features" className="mt-12">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="materials">Materials</TabsTrigger>
                <TabsTrigger value="care">Care</TabsTrigger>
              </TabsList>
              <TabsContent value="features" className="pt-6">
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="materials" className="pt-6">
                <ul className="space-y-2">
                  {product.materials.map((material, i) => (
                    <li key={i} className="flex">
                      <span>•</span>
                      <span className="ml-2">{material}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="care" className="pt-6">
                <ul className="space-y-2">
                  {product.careInstructions.map((care, i) => (
                    <li key={i} className="flex">
                      <span>•</span>
                      <span className="ml-2">{care}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <h2 className="text-2xl font-serif font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((product) => (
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
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
