import {
  Category,
  CategoryTranslation,
  ProductCategory,
  ProductSizes,
  ProductVariant,
} from "@/generated/prisma/client";

import { Prisma } from "@/generated/prisma/client";
import { useTranslations } from "next-intl";

export type TServerActionResponse = { success: boolean; message: string };

export type TCategory = Category & { translations: CategoryTranslation[] };

export type TProductSizes = ProductSizes;
export type TProductVariant = ProductVariant;

export type TProductCategory = ProductCategory & {
  category: TCategory;
};

export type TProduct = Prisma.ProductGetPayload<{
  include: {
    translations: true;
    categories: {
      include: {
        category: {
          include: {
            translations: true;
          };
        };
      };
    };
    variants: true;
  };
}>;

export interface IProductFilterOptions {
  limit?: number;
  pageNumber?: number;
  category?: string;
  priceRange?: string;
  rating?: number;
}

export type TCartItem = {
  slug: string;
  productId: string;
  variantId?: string;
  variants?: TProductVariant[];
  title: string;
  description?: string;
  image: string;
  categories: string[];
  price: number;
  stock: number;
  quantity?: number;
  maxQuantity?: number;
  discount?: number;
  sizeLabel?: string;
};

export type CartState = {
  cartItems: TCartItem[];
  isLoading: boolean;
};

export type Ttranslations = ReturnType<typeof useTranslations>;

export type TUserReview = {
  rating: number;
  comment: string | null;
} | null;

export type TProductReview = Prisma.ReviewGetPayload<{
  include: {
    user: {
      select: {
        name: true;
      };
    };
  };
}>;

export type TTestiomnialsReviews = Prisma.ReviewGetPayload<{
  include: {
    user: {
      select: {
        name: true;
      };
    };
    product: {
      select: {
        translations: {
          where: {
            language: string;
          };
          select: {
            title?: true;
          };
        };
      };
    };
  };
}>;
