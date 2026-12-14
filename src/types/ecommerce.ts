export type ProductCategory =
    | "Electronics"
    | "Home & Living"
    | "Everyday Essentials"

export type ItemCondition = "Brand New" | "Pre-Loved";

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    category: ProductCategory;
    condition: ItemCondition;
    imageUrl: string;
    stock: number;
}

export interface CartItem {
    product: Product;
    quantity: number;
}