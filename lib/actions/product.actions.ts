'use server';
import { prisma } from '@/db/prisma';
import { convertToPlainObject, formatError } from '../utils';
import { LATEST_PRODUCTS_LIMIT, PAGE_SIZE } from '../constants';
import { revalidatePath } from 'next/cache';
import { insertProductSchema, updateProductSchema } from '../validators';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import sampleData from '@/db/sample-data';

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);

const sampleProducts = sampleData.products.map((product, index) => ({
  ...product,
  id: `sample-product-${index + 1}`,
  price: product.price.toString(),
  rating: product.rating.toString(),
  createdAt: new Date(Date.now() - index * 1000),
}));

const getSampleCategories = () =>
  Array.from(new Set(sampleProducts.map((product) => product.category))).map(
    (category) => ({
      category,
      _count: sampleProducts.filter((product) => product.category === category)
        .length,
    })
  );

// Get latest products
export async function getLatestProducts() {
  if (!hasDatabaseUrl) {
    return sampleProducts
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, LATEST_PRODUCTS_LIMIT);
  }

  const data = await prisma.product.findMany({
    take: LATEST_PRODUCTS_LIMIT,
    orderBy: { createdAt: 'desc' },
  });

  return convertToPlainObject(data);
}

// Get single product by it's slug
export async function getProductBySlug(slug: string) {
  if (!hasDatabaseUrl) {
    return sampleProducts.find((product) => product.slug === slug) || null;
  }

  return await prisma.product.findFirst({
    where: { slug: slug },
  });
}

// Get single product by it's ID
export async function getProductById(productId: string) {
  if (!hasDatabaseUrl) {
    return (
      sampleProducts.find((product) => product.id === productId) || null
    );
  }

  const data = await prisma.product.findFirst({
    where: { id: productId },
  });

  return convertToPlainObject(data);
}

// Get all products
export async function getAllProducts({
  query,
  limit = PAGE_SIZE,
  page,
  category,
  price,
  rating,
  sort,
}: {
  query: string;
  limit?: number;
  page: number;
  category?: string;
  price?: string;
  rating?: string;
  sort?: string;
}) {
  if (!hasDatabaseUrl) {
    const filteredProducts = sampleProducts
      .filter((product) =>
        query && query !== 'all'
          ? product.name.toLowerCase().includes(query.toLowerCase())
          : true
      )
      .filter((product) =>
        category && category !== 'all' ? product.category === category : true
      )
      .filter((product) => {
        if (!price || price === 'all') return true;
        const [min, max] = price.split('-').map(Number);
        return Number(product.price) >= min && Number(product.price) <= max;
      })
      .filter((product) =>
        rating && rating !== 'all' ? Number(product.rating) >= Number(rating) : true
      )
      .sort((a, b) =>
        sort === 'lowest'
          ? Number(a.price) - Number(b.price)
          : sort === 'highest'
          ? Number(b.price) - Number(a.price)
          : sort === 'rating'
          ? Number(b.rating) - Number(a.rating)
          : b.createdAt.getTime() - a.createdAt.getTime()
      );

    return {
      data: filteredProducts.slice((page - 1) * limit, page * limit),
      totalPages: Math.ceil(filteredProducts.length / limit),
    };
  }

  // Query filter
  const queryFilter: Prisma.ProductWhereInput =
    query && query !== 'all'
      ? {
          name: {
            contains: query,
            mode: 'insensitive',
          } as Prisma.StringFilter,
        }
      : {};

  // Category filter
  const categoryFilter = category && category !== 'all' ? { category } : {};

  // Price filter
  const priceFilter: Prisma.ProductWhereInput =
    price && price !== 'all'
      ? {
          price: {
            gte: Number(price.split('-')[0]),
            lte: Number(price.split('-')[1]),
          },
        }
      : {};

  // Rating filter
  const ratingFilter =
    rating && rating !== 'all'
      ? {
          rating: {
            gte: Number(rating),
          },
        }
      : {};

  const data = await prisma.product.findMany({
    where: {
      ...queryFilter,
      ...categoryFilter,
      ...priceFilter,
      ...ratingFilter,
    },
    orderBy:
      sort === 'lowest'
        ? { price: 'asc' }
        : sort === 'highest'
        ? { price: 'desc' }
        : sort === 'rating'
        ? { rating: 'desc' }
        : { createdAt: 'desc' },
    skip: (page - 1) * limit,
    take: limit,
  });

  const dataCount = await prisma.product.count();

  return {
    data,
    totalPages: Math.ceil(dataCount / limit),
  };
}

// Delete a product
export async function deleteProduct(id: string) {
  try {
    const productExists = await prisma.product.findFirst({
      where: { id },
    });

    if (!productExists) throw new Error('Product not found');

    await prisma.product.delete({ where: { id } });

    revalidatePath('/admin/products');

    return {
      success: true,
      message: 'Product deleted successfully',
    };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

// Create a product
export async function createProduct(data: z.infer<typeof insertProductSchema>) {
  try {
    const product = insertProductSchema.parse(data);
    await prisma.product.create({ data: product });

    revalidatePath('/admin/products');

    return {
      success: true,
      message: 'Product created successfully',
    };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

// Update a product
export async function updateProduct(data: z.infer<typeof updateProductSchema>) {
  try {
    const product = updateProductSchema.parse(data);
    const productExists = await prisma.product.findFirst({
      where: { id: product.id },
    });

    if (!productExists) throw new Error('Product not found');

    await prisma.product.update({
      where: { id: product.id },
      data: product,
    });

    revalidatePath('/admin/products');

    return {
      success: true,
      message: 'Product updated successfully',
    };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

// Get all categories
export async function getAllCategories() {
  if (!hasDatabaseUrl) {
    return getSampleCategories();
  }

  const data = await prisma.product.groupBy({
    by: ['category'],
    _count: true,
  });

  return data;
}

// Get featured products
export async function getFeaturedProducts() {
  if (!hasDatabaseUrl) {
    return sampleProducts
      .filter((product) => product.isFeatured)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 4);
  }

  const data = await prisma.product.findMany({
    where: { isFeatured: true },
    orderBy: { createdAt: 'desc' },
    take: 4,
  });

  return convertToPlainObject(data);
}
