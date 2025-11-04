export class Product {
    constructor(
        public id: number,
        public title: string,
        public price: number,
        public discountPercentage: number,
        public category: string
    ) {}

    displayDetails(): string {
        return `Product: ${this.title}, Price: $${this.price.toFixed(2)}, Category: ${this.category}`;
    }

    getPriceWithDiscount(): number {
        return this.price - this.price * (this.discountPercentage / 100);
    }
}