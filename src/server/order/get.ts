import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { requireUser } from "../server-utils";

type Props = {
  limit?: number;
  pageNumber?: number;
  search?: string;
  sort?: {
    field: "totalPrice" | "createdAt" | "status" | "discount";
    order: "asc" | "desc";
  };
};

export async function actionGetUserOrders(options: Props = {}) {
  const {
    limit = 10,
    pageNumber = 1,
    search,
    sort = { field: "createdAt", order: "desc" },
  } = options;
  try {
    const user = await requireUser();
    const where: Prisma.OrderWhereInput = {
      userId: user.id,
      status: { not: "CANCELLED" },
      ...(search && {
        OR: [
          { id: { contains: search, mode: "insensitive" } },
          {
            products: {
              some: {
                productName: { contains: search, mode: "insensitive" },
              },
            },
          },
        ],
      }),
    };
    const [orders, totalCount] = await Promise.all([
      prisma.order.findMany({
        where,
        ...(pageNumber && limit && { skip: (pageNumber - 1) * limit }),
        ...(limit && { take: limit }),
        orderBy: { [sort.field]: sort.order },
        include: {
          products: {
            include: {
              product: true,
            },
          },
        },
      }),
      prisma.order.count({ where }),
    ]);
    return { success: true, data: orders, totalCount };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}

export type OrderType = Awaited<
  ReturnType<typeof actionGetUserOrders>
>["data"][number &
  keyof Awaited<ReturnType<typeof actionGetUserOrders>>["data"]];

export const actionGetUserOrder = async (orderId: string) => {
  try {
    await requireUser();
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        products: {
          include: {
            product: true,
          },
        },
      },
    });
    return { success: true, data: order };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
};
