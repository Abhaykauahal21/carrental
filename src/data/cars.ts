export interface Car {
    id: string;
    name: string;
    brand: string;
    pricePerDay: number;
    images: string[];
    transmission: "Automatic" | "Manual" | "6 Speed";
    fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
    seats: number;
    description: string;
    category: "Luxury" | "Sport" | "SUV" | "Electric";
}

export const cars: Car[] = [
    {
        id: "urus-2024",
        name: "Urus",
        brand: "Lamborghini",
        pricePerDay: 225,
        images: [
            "/images/featured-green-car.png",
            "https://images.unsplash.com/photo-1544636331-e268592033c2",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537"
        ],
        transmission: "Manual",
        fuelType: "Petrol",
        seats: 5,
        category: "SUV",
        description: "The Lamborghini Urus is the first Super Sport Utility Vehicle in the world to combine the soul of a super sports car with the functionality of an SUV. Powered by a 4.0-liter twin-turbo V8 engine, it offers both visceral power and unparalleled handling."
    },
    {
        id: "porsche-911",
        name: "911 Carrera",
        brand: "Porsche",
        pricePerDay: 320,
        images: [
            "/images/premium-porsche.png",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e"
        ],
        transmission: "Automatic",
        fuelType: "Petrol",
        seats: 2,
        category: "Sport",
        description: "An icon of automotive engineering, the Porsche 911 Carrera combines timeless design with cutting-edge performance. Its rear-mounted boxer engine provides an unmistakable roar and a driving experience that remains the benchmark for all sports cars."
    },
    {
        id: "range-rover",
        name: "Range Rover Sport",
        brand: "Land Rover",
        pricePerDay: 180,
        images: [
            "/images/cat-suv.png",
            "https://images.unsplash.com/photo-1567818738066-1c88086088f1",
            "https://images.unsplash.com/photo-1606148633261-7049e75a408c"
        ],
        transmission: "Automatic",
        fuelType: "Diesel",
        seats: 5,
        category: "Luxury",
        description: "The luxury SUV that defines refinement. The Range Rover Sport offers a compelling blend of off-road capability and on-road performance, wrapped in a sophisticated cabin with the latest technology and premium materials."
    },
    {
        id: "tesla-model-s",
        name: "Model S Plaid",
        brand: "Tesla",
        pricePerDay: 250,
        images: [
            "/images/cat-electric.png",
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e",
            "https://images.unsplash.com/photo-1617788130097-1355a73b7628"
        ],
        transmission: "Automatic",
        fuelType: "Electric",
        seats: 5,
        category: "Electric",
        description: "Plaid is the fastest-accelerating car in production today. Model S Plaid has more than 1,000 horsepower and all-wheel drive, allowing it to reach 0-60 mph in less than two seconds while providing a clean, minimalist interior."
    },
    {
        id: "bentley-continental",
        name: "Continental GT",
        brand: "Bentley",
        pricePerDay: 450,
        images: [
            "https://images.unsplash.com/photo-1532581133564-9ca587df143d",
            "https://images.unsplash.com/photo-1549399542-7e3f8b79c341",
            "https://images.unsplash.com/photo-1534093607318-f025413f49cb"
        ],
        transmission: "Automatic",
        fuelType: "Petrol",
        seats: 4,
        category: "Luxury",
        description: "The Bentley Continental GT is the ultimate grand tourer. It offers an incredible blend of handcrafted luxury, effortless performance, and a presence that is unmatched on the road."
    }
];
