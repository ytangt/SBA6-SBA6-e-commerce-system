import { Product } from "../models/Product";

export function calculateTax(product: Product): number {
    const standardTaxRate = 0.0475;
    const groceriesTaxRate = 0.03;
    const rate = product.category.toLowerCase() === "groceries" ? groceriesTaxRate : standardTaxRate;
    return product.price * rate;
}