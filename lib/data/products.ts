"use server";

export const listProducts = async (limit: number = 20, offset: number = 0) => {
  try {
    const productsFetch = await fetch(
      `https://fakestoreapiserver.reactbd.org/api/products?limit=${limit}&offset=${offset}`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour
      },
    );
    const products = await productsFetch.json();
    return products || { data: [], totalProducts: 0 };
  } catch (error) {
    console.log(error);
    return { data: [], totalProducts: 0 };
  }
};
