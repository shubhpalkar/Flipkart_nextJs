"use client";

import Stripe from "stripe";
import { Card, CardContent, CardTitle } from "./ui/card";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  products: Stripe.Product[];
}

export const Carousel = ({ products }: Props) => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [products.length]);

  const currentProduct = products[current];

  const price = currentProduct.default_price as Stripe.Price;

  return (
  <Card className="relative w-full h-[320px] flex items-center justify-center overflow-hidden rounded-lg shadow-md" >
    <Link href={`/products/${currentProduct.id}`} className="absolute inset-0 z-10" />
    {currentProduct.images && currentProduct.images[0] && (
      <Image
        src={currentProduct.images[0]}
        alt={currentProduct.name}
         width={300}   
        height={300} 
        className="object-cover transition-all duration-500"
      />
    )}

    <CardContent className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white text-center">
      <CardTitle className="text-3xl font-bold mb-2">
        {currentProduct.name}
      </CardTitle>

      {price && price.unit_amount && (
        <p className="text-xl font-semibold">
          {(price.unit_amount / 100).toFixed(2)} ₹
        </p>
      )}
    </CardContent>
  
  </Card>
);
};