import { ProductCard } from '@/components/store/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';

// Mock data that would come from Firestore
const products: Product[] = PlaceHolderImages.map((p, i) => ({
  id: p.id,
  name: p.description,
  price: 12.99 + i * 3,
  category: 'Hygiene',
  image: p.imageUrl,
  imageHint: p.imageHint,
  stock: 100,
  description: `High quality and comfortable ${p.description.toLowerCase()}.`,
}));


export default function StorePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-foreground">
          Product Store
        </h1>
        <p className="text-lg text-muted-foreground">
          Affordable and accessible hygiene products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
