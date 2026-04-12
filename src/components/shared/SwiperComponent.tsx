"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";

type Props = {
  children: React.ReactNode;
  swiperClass?: string;
  swiperItemClass?: string;
  delay?: number;
};

export function SwiperComponent({
  children,
  swiperClass,
  swiperItemClass,
  delay = 3000,
}: Props) {
  const slides = React.Children.toArray(children);
  const plugin = React.useRef(
    Autoplay({ delay: delay, stopOnInteraction: false }),
  );
  return (
    <Carousel
      className={cn("w-full", swiperClass)}
      plugins={[plugin.current]} // Add the autoplay plugin
      onMouseEnter={() => plugin.current.stop()} // Optional: Stops when the mouse hovers
      onMouseLeave={() => plugin.current.play()}
    >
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
