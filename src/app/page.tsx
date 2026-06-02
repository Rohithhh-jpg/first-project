
"use client";

import { useState, useMemo, useEffect } from "react";
import Header from "@/components/Header";
import CategorySection from "@/components/CategoryCarousel";
import ProductDetailModal from "@/components/ProductDetailModal";
import { MOCK_PRODUCTS, CATEGORIES, Product } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  ShoppingBag, 
  SearchX,
  TrendingUp,
  Percent,
  LayoutGrid
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function Home() {
  const [isStudentMode, setIsStudentMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState<string | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getUTCFullYear().toString());
  }, []);

  const getBestPrice = (product: Product) => {
    return Math.min(...product.currentPrices.map(p => p.price));
  };

  const bestSellers = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => p.id.endsWith('1') || p.id.endsWith('3')).slice(0, 36);
  }, []);

  const cheapestThings = useMemo(() => {
    return [...MOCK_PRODUCTS].sort((a, b) => getBestPrice(a) - getBestPrice(b)).slice(0, 36);
  }, []);

  const filteredProducts = useMemo(() => {
    let results = MOCK_PRODUCTS;
    if (isStudentMode) results = results.filter(p => p.isStudentDeal);
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    } else if (selectedCategory) {
      results = results.filter(p => p.category === selectedCategory);
    }
    return results;
  }, [isStudentMode, searchQuery, selectedCategory]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        isStudentMode={isStudentMode} 
        onStudentModeToggle={setIsStudentMode} 
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val) setSelectedCategory(null);
        }}
      />

      <div className="bg-white border-b sticky top-20 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Button 
            variant={!selectedCategory && !searchQuery ? "default" : "ghost"}
            size="sm"
            onClick={() => { setSelectedCategory(null); setSearchQuery(""); }}
            className="rounded-full whitespace-nowrap font-bold h-9 px-4"
          >
            All Featured
          </Button>
          {CATEGORIES.map(cat => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "secondary" : "ghost"}
              size="sm"
              onClick={() => { setSelectedCategory(cat.id); setSearchQuery(""); }}
              className={`rounded-full whitespace-nowrap h-9 px-4 ${selectedCategory === cat.id ? 'bg-secondary/20 text-secondary' : ''}`}
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      <main className="flex-1">
        {!searchQuery && !selectedCategory && (
          <section className="py-12 bg-gradient-to-b from-white to-gray-50">
            <div className="container mx-auto px-4 text-center space-y-4">
              <h1 className="font-headline text-5xl md:text-7xl tracking-tighter">THE SMARTER <span className="gradient-text">WAY TO SAVE</span></h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">AI-powered price tracking across Amazon, Flipkart, & more.</p>
            </div>
          </section>
        )}

        <div className="bg-white">
          {filteredProducts.length > 0 ? (
            <>
              {!searchQuery && !selectedCategory ? (
                <>
                  <CategorySection title="Best Sellers" icon={<TrendingUp className="text-primary" />} products={bestSellers} onProductClick={handleProductClick} />
                  <CategorySection title="Cheapest Things" icon={<Percent className="text-secondary" />} products={cheapestThings} onProductClick={handleProductClick} />
                </>
              ) : (
                <div className="container mx-auto px-4 py-12">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => {
                      const bestPrice = Math.min(...product.currentPrices.map(p => p.price));
                      return (
                        <Card key={product.id} className="group cursor-pointer rounded-3xl overflow-hidden border-2 border-transparent hover:border-primary/20 shadow-sm hover:shadow-xl transition-all bouncy-hover" onClick={() => handleProductClick(product)}>
                          <div className="relative aspect-square bg-gray-50/50 p-6">
                            <Image src={product.imageUrl} alt={product.name} fill className="object-contain p-4" />
                          </div>
                          <CardContent className="p-6">
                            <p className="text-xs font-bold text-primary mb-1">{product.brand}</p>
                            <h3 className="font-headline text-lg line-clamp-1 mb-4">{product.name}</h3>
                            <p className="text-2xl font-headline">₹{bestPrice.toLocaleString('en-IN')}</p>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="container mx-auto px-4 py-32 flex flex-col items-center text-center space-y-4">
              <SearchX size={64} className="text-gray-300" />
              <h2 className="font-headline text-3xl">No matches found</h2>
              <Button onClick={() => { setSearchQuery(""); setSelectedCategory(null); }} variant="outline" className="rounded-xl">Clear All</Button>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-50 border-t py-12">
        <div className="container mx-auto px-4 text-center">
          <span className="font-headline text-xl tracking-tighter text-primary">SUITH</span>
          <p className="text-xs text-muted-foreground/60 mt-4">© {currentYear || "..."} SUITH. All rights reserved.</p>
        </div>
      </footer>

      <ProductDetailModal product={selectedProduct} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
