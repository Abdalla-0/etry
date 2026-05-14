"use client";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import SearchProductsSkeleton from "@/components/application/Feedback/Skeleton/SearchProductsSkeleton";
import ProductPrice from "@/components/application/Product/ProductPrice";
import { Routes } from "@/constants/enums";
import { SEARCH_DELAY } from "@/constants/variables";
import { Link } from "@/i18n/navigation";
import { getProductData } from "@/lib/product";
import { TProduct } from "@/lib/types";
import { getSearchProducts } from "@/server/produscts/get";
import { AnimatePresence, motion } from "framer-motion";
import { CircleX, Search, X } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";

const SearchHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const [results, setResults] = useState<TProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const locale = useLocale();
  const t = useTranslations("shared.messages");
  const tForms = useTranslations("forms.placeholders");

  const handleClose = () => {
    setIsOpen(false);
    setText("");
    setResults([]);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!text.trim()) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const delay = setTimeout(async () => {
      try {
        const data = await getSearchProducts(locale, text);
        setResults(data);
      } catch (error) {
        console.error("Search Error:", error);
      } finally {
        setIsLoading(false);
      }
    }, SEARCH_DELAY);

    return () => clearTimeout(delay);
  }, [locale, text]);

  return (
    <>
      <Search className="icon-nav" onClick={() => setIsOpen(true)} />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-layer-gradient backdrop-blur-md flex flex-col items-center pt-20 sm:pt-32 px-4 overflow-hidden h-screen"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 end-6 text-foreground hover:rotate-90 transition-transform duration-300"
            >
              <X size={28} />
            </button>

            {/* Input Wrapper */}
            <div className="relative group w-full max-w-2xl shrink-0">
              <Search className="absolute start-0 top-1 text-muted" size={20} />
              <input
                onChange={(e) => setText(e.target.value)}
                value={text}
                type="text"
                placeholder={tForms("search")}
                autoFocus
                className="w-full bg-transparent border-b ps-10 border-muted text-foreground text-lg outline-none pb-3 focus:border-primary transition-colors placeholder:text-sm"
              />
              <AnimatePresence>
                {text && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    onClick={() => setText("")}
                    className="absolute end-0 top-1 text-muted-foreground hover:text-destructive"
                  >
                    <CircleX size={24} strokeWidth={1.5} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Results Area */}
            <div className="w-full max-w-2xl mt-6 sm:mt-10 overflow-y-auto pb-10 max-h-[60vh]">
              {isLoading ? (
                <div className="space-y-2 divide-y divide-muted/20">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <SearchProductsSkeleton key={i} />
                  ))}
                </div>
              ) : results.length > 0 ? (
                <div className="grid gap-3 divide-y divide-muted/20">
                  {results.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      locale={locale}
                      handleClose={handleClose}
                    />
                  ))}
                </div>
              ) : (
                text.length > 0 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-muted-foreground mt-10 italic font-light"
                  >
                    {t("noResults")} &quot;{text}&quot;
                  </motion.p>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const ProductCard = ({
  product,
  locale,
  handleClose,
}: {
  product: TProduct;
  locale: string;
  handleClose?: () => void;
}) => {
  const { basePrice, finalPrice, hasDiscount } = getProductData(product);
  return (
    <FadeInUp>
      <div className="flex items-center gap-4 p-3 hover:bg-muted/10 transition-all cursor-pointer group rounded-lg">
        <Link
          href={`${Routes.SHOP}/${product.slug}`}
          className="relative size-20 shrink-0 rounded-lg overflow-hidden"
          onClick={handleClose}
        >
          <Image
            src={product.image}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            alt="Product Image"
          />
        </Link>
        <div className="flex-1">
          <Link
            href={`${Routes.SHOP}/${product.slug}`}
            className="h6 text-foreground font-medium group-hover:text-primary transition-colors line-clamp-1"
            onClick={handleClose}
          >
            {product.translations.find((t) => t.language === locale)?.title ||
              product.translations[0]?.title}
          </Link>
          <p className="text-muted-foreground text-xs mt-1 line-clamp-1">
            {product.translations?.[0]?.description}
          </p>
          <ProductPrice
            basePrice={basePrice}
            finalPrice={finalPrice}
            hasDiscount={hasDiscount}
          />
        </div>
      </div>
    </FadeInUp>
  );
};

export default SearchHeader;
