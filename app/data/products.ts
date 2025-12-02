export type Product = {
    id: string;
    name: string;
    price: number;
    oldPrice?: number;
    imageUrl: string;
    description: string;
    badge?: string;
};

export const products: Product[] = [
    {
        id: "410485",
        name: "185mm 37/2.52 x 1C BW Green/Yellow",
        price: 0.89,
        oldPrice: 25.0,
        imageUrl: "https://www.carpartsdirect.asia/wp-content/uploads/2025/07/pexels-michel-avril-1082999050-30351144_small2.jpg",
        description:
            "High quality branded promo item with limited stock and heavy discount.",
        badge: "Special"
    },
    {
        id: "101762",
        name: "5/8\" Simplex 12 Tooth BS Sprocket",
        price: 46.5,
        oldPrice: 58.0,
        imageUrl: "https://www.ortery.com/wp-content/uploads/2016/01/ex-still-auto-02.jpg",
        description:
            "Durable sprocket for industrial applications with precise machining.",
        badge: "Hot"
    },
    // add more products...
];
