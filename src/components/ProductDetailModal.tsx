
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ExternalLink, 
  TrendingDown, 
  Clock, 
  Zap,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { Product } from "@/lib/mock-data";
import { aiDealAdvisorRecommendation, AIDealAdvisorRecommendationOutput } from "@/ai/flows/ai-deal-advisor-recommendation";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [advice, setAdvice] = useState<AIDealAdvisorRecommendationOutput | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!product) return null;

  const handleAdvisor = async () => {
    setIsAnalyzing(true);
    try {
      const result = await aiDealAdvisorRecommendation({
        productName: product.name,
        currentPrices: product.currentPrices.map(p => ({ platformName: p.platformName, price: p.price })),
        historicalPriceTrends: product.historicalTrends
      });
      setAdvice(result);
    } catch (error) { } finally { setIsAnalyzing(false); }
  };

  const lowestPrice = product.currentPrices.reduce((prev, curr) => (prev.price < curr.price) ? prev : curr);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 rounded-3xl">
        <div className="flex flex-col md:flex-row h-full">
          <div className="md:w-1/2 bg-gray-50 p-8 flex items-center justify-center">
            <div className="relative w-full aspect-square bg-white rounded-3xl shadow-lg overflow-hidden">
               <Image src={product.imageUrl} alt={product.name} fill className="object-contain p-4" />
            </div>
          </div>

          <div className="md:w-1/2 p-8 flex flex-col gap-6">
            <DialogHeader>
              <Badge variant="outline" className="w-fit mb-2">{product.brand}</Badge>
              <DialogTitle className="font-headline text-3xl">{product.name}</DialogTitle>
              <DialogDescription>{product.description}</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <h4 className="font-bold flex items-center gap-2">
                <TrendingDown className="text-secondary" size={20} />
                Live Price Comparison
              </h4>
              <div className="grid gap-2">
                {product.currentPrices.map((p) => (
                  <div key={p.platformName} className={`flex items-center justify-between p-3 rounded-xl border ${p.price === lowestPrice.price ? 'border-secondary bg-secondary/5' : 'bg-white'}`}>
                    <span className="font-bold">{p.platformName}</span>
                    <div className="flex items-center gap-4">
                      <span className="font-headline text-lg">
                        {isMounted ? `₹${p.price.toLocaleString('en-IN')}` : p.price.toString()}
                      </span>
                      <Button size="sm" variant="ghost" asChild>
                        <a href={p.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /></a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold flex items-center gap-2 text-primary">
                  <Sparkles size={20} />
                  AI Deal Advisor
                </h4>
                {!advice && !isAnalyzing && (
                  <Button onClick={handleAdvisor} size="sm" className="rounded-full">Analyze Trends</Button>
                )}
              </div>

              {isAnalyzing && <Progress value={75} className="h-2" />}

              {advice && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
                  <div className={`p-4 rounded-xl border-2 flex gap-4 ${advice.recommendation === 'buyNow' ? 'border-secondary bg-secondary/10' : 'border-accent bg-accent/10'}`}>
                    <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-white ${advice.recommendation === 'buyNow' ? 'bg-secondary' : 'bg-accent'}`}>
                      {advice.recommendation === 'buyNow' ? <Zap size={20} /> : <Clock size={20} />}
                    </div>
                    <div className="text-sm">
                      <p className="font-headline mb-1 uppercase tracking-wider">{advice.recommendation === 'buyNow' ? 'BUY NOW' : 'WAIT FOR DEAL'}</p>
                      <p className="text-gray-700">{advice.reason}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Button asChild className="w-full h-14 text-lg font-headline rounded-2xl bg-primary hover:bg-primary/90 shadow-xl group">
              <a href={lowestPrice.url} target="_blank" rel="noopener noreferrer">
                Go to {lowestPrice.platformName}
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
