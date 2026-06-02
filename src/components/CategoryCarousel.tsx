
"use client";

import { useState, useEffect, ReactNode } from "react";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/mock-data";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface CategorySectionProps {
  title: string;
  icon?: ReactNode;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export default function CategorySection({ title, icon, products, onProductClick }: CategorySectionProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="py-12 border-b last:border-0">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline text-3xl flex items-center gap-3">
            {icon}
            {title}
          </h2>
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
            {products.length} Items
          </div>
        </div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-4">
            {products.map((product) => {
              const bestPriceObj = product.currentPrices.reduce((prev, curr) => (prev.price < curr.price) ? prev : curr);
              const bestPrice = bestPriceObj.price;
              
              return (
                <CarouselItem key={product.id} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div className="group cursor-pointer" onClick={() => onProductClick(product)}>
                    <Card className="rounded-3xl border-2 border-transparent hover:border-primary/20 overflow-hidden bouncy-hover bg-white shadow-sm hover:shadow-xl transition-all">
                      <div className="relative aspect-square bg-gray-50/50 p-6">
                        <Image src={product.imageUrl} alt={product.name} fill className="object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                        {product.isStudentDeal && <Badge className="absolute top-4 left-4 bg-secondary">DEAL</Badge>}
                      </div>
                      <CardContent className="p-6">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{product.brand}</span>
                        <h3 className="font-headline text-lg line-clamp-1 mb-4">{product.name}</h3>
                        <div 
                          className="inline-block p-1 -m-1 group/price cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(bestPriceObj.url, '_blank', 'noopener,noreferrer');
                          }}
                        >
                          <p className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1">
                            Best Online Price <ExternalLink size={10} className="opacity-0 group-hover/price:opacity-100 transition-opacity" />
                          </p>
                          <p className="text-2xl font-headline text-foreground group-hover/price:text-primary transition-colors">
                            {isMounted ? `₹${bestPrice.toLocaleString('en-IN')}` : bestPrice.toString()}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden lg:flex" />
          <CarouselNext className="hidden lg:flex" />
        </Carousel>
      </div>
    </section>
  );
}
