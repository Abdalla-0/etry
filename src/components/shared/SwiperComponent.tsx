import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  swiperClass?: string;
  swiperItemClass?: string;
};

export function SwiperComponent({
  children,
  swiperClass,
  swiperItemClass,
}: Props) {
  const slides = React.Children.toArray(children);
  return (
    <Carousel className={cn("w-full", swiperClass)}>
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index} className={cn(swiperItemClass)}>
            {slide}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
