"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { ShoppingCartIcon } from "lucide-react";
import { ShoppingCart } from "./shopping-cart";


export function ShoppingCartButton() {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="relative rounded-full"
        onClick={() => setIsCartOpen(true)}
      >
        <ShoppingCartIcon className="h-5 w-5" />
        {cartCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -right-2 -top-2 h-5 w-5 justify-center rounded-full p-0"
          >
            {cartCount}
          </Badge>
        )}
        <span className="sr-only">Open cart</span>
      </Button>
      <ShoppingCart open={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}
