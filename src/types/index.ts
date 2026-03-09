export interface Car {
    _id: string;
    id?: string; // For backward compatibility with static data
    name: string;
    brand: string;
    images: string[];
    pricePerDay: number;
    transmission: 'Automatic' | 'Manual' | '6 Speed';
    fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
    seats: number;
    description: string;
    category: 'Luxury' | 'Sport' | 'SUV' | 'Electric' | 'Van' | 'Hatchback' | 'Sedan';
    isAvailable: boolean;
    features: string[];
}

export interface Booking {
    _id: string;
    car: Car | string;
    customer: {
        name: string;
        email: string;
        phone: string;
    };
    pickupLocation: string;
    dropLocation: string;
    pickupDate: string;
    returnDate: string;
    driverOption: 'With Driver' | 'Self Drive';
    totalAmount: number;
    status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
    paymentStatus: 'Pending' | 'Completed' | 'Failed';
}

export interface DashboardStats {
    totalCars: number;
    totalBookings: number;
    totalRevenue: number;
    recentBookings: Booking[];
}
