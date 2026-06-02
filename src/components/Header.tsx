"use client";

import { ShoppingBag, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface HeaderProps {
  isStudentMode: boolean;
  onStudentModeToggle: (val: boolean) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
}

export default function Header({ 
  isStudentMode, 
  onStudentModeToggle,
  searchQuery,
  onSearchChange
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        <div 
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => {
            onSearchChange("");
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="p-2 bg-primary rounded-xl text-white transform group-hover:rotate-12 transition-transform">
            <ShoppingBag size={24} />
          </div>
          <span className="font-headline text-2xl tracking-tighter text-primary">SUITH</span>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl relative">
          <Input 
            placeholder="Search for Mobiles, Laptops, Brands..." 
            className="pl-10 h-12 rounded-full border-2 border-gray-100 focus:border-primary transition-all"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
            <div className="flex items-center space-x-2">
              <Switch 
                id="student-mode" 
                checked={isStudentMode}
                onCheckedChange={onStudentModeToggle}
              />
              <Label htmlFor="student-mode" className="text-xs font-bold text-secondary cursor-pointer whitespace-nowrap">
                STUDENT BUDGET
              </Label>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full">
              <User size={20} />
            </Button>
            <Badge variant="outline" className="font-bold border-accent text-accent animate-pulse">
              HOT DEALS
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
