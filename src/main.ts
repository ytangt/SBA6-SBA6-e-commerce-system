import { fetchProducts, submitFeedback } from "./services/apiService";
import { handleError } from "./utils/errorHandler";

async function main() {
    try {
        const products = await fetchProducts();
        products.forEach(p => console.log(p.displayDetails()));
        await submitFeedback({ userId: 1, message: "Great products!" });
    } catch (err) {
        handleError(err);
    }
}

main();