import { Product } from "../models/Product";
import { ApiError } from "../utils/errorHandler";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts(): Promise<Product[]> {
    try {
        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new ApiError(`Failed to fetch products: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        return data.products.map(
            (item: any) =>
                new Product(item.id, item.title, item.price, item.discountPercentage, item.category)
        );
    } catch (error: any) {
        throw new ApiError(error.message || "Unknown network error");
    }
}


export async function submitFeedback(feedback: { userId: number; message: string }) {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(feedback),
        });

        if (!response.ok) {
            throw new ApiError(`Failed to submit feedback: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Feedback submitted:", data);
        return data;
    } catch (error: any) {
        throw new ApiError(error.message || "Unknown network error");
    }
}