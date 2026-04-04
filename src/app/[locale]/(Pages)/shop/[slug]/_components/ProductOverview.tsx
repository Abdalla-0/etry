"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useTranslations } from "next-intl";
import ReviewItem from "./ReviewItem";
import { Star } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { TProduct } from "@/lib/types";
type Props = {
  product: TProduct;
};
const ProductOverview = ({ product }: Props) => {
  // const t = useTranslations("shared.pages");

  const tabTriggerData = [
    {
      value: "description",
      title: "Description",
    },
    {
      value: "reviews",
      title: "Reviews",
    },
  ];

  return (
    <section className="mt-4 w-full max-w-2xl">
      <Tabs defaultValue="description">
        <TabsList className="p-2 gap-2 md:gap-4 rounded-full flex-wrap">
          {tabTriggerData.map((item, index) => (
            <TabsTrigger
              key={index}
              value={item.value}
              className={
                "text-base md:px-14! px-4 py-2 hover:bg-black/10 transition-all duration-300 flex-1"
              }
            >
              {item.title}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="description">
          {product.translations[0].longDescription ? (
            <p>{product.translations[0].longDescription}</p>
          ) : (
            <p>No description available</p>
          )}
        </TabsContent>
        <TabsContent value="reviews">
          <div className="max-w-3xl space-y-8">
            {/* Reviews List */}
            <div className="space-y-2">
              <ReviewItem
                name="Nicolas cage"
                date="July 21, 2021"
                rating={4}
                content="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour"
              />
              <ReviewItem
                name="Nicolas cage"
                date="July 21, 2021"
                rating={3}
                content="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour"
              />

              <Button variant={"link"} className="mt-6 w-full">
                View All Reviews
              </Button>
            </div>

            {/* Write a Review Form */}
            <div className="space-y-6 pt-6">
              <h3 className="h3">Write a Review</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm title-font block mb-2">
                    Your rating
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        className={
                          star <= 4
                            ? "fill-primary text-primary cursor-pointer"
                            : "text-muted-foreground cursor-pointer"
                        }
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm title-font block">
                    Review Content
                  </label>
                  <Textarea
                    placeholder="Write your experience..."
                    className="min-h-37.5 bg-transparent border-primary/50 focus-visible:ring-primary rounded-2xl p-4"
                  />
                </div>

                <Button className="rounded-full px-10 py-6 bg-primary text-primary-foreground hover:bg-primary/90 title-font">
                  Submit
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default ProductOverview;
