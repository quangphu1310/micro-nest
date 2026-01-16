import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface Address {
    street: string;
    city: string;
    country: string;
    zipCode: string;
}

export interface OrderItem {
    id: string;
    date: string;
    total: number;
    status: 'Delivered' | 'Shipping' | 'Processing' | 'Cancelled';
    items: number;
}

export interface UserProfile {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    avatar: string;
    address: Address;
    orderHistory: OrderItem[];
    memberSince: string;
    totalOrders: number;
    totalSpent: number;
}

@Injectable({ providedIn: 'root' })
export class ProfileMockService {
    private mockProfile: UserProfile = {
        id: 'USER-001',
        firstName: 'Phú',
        lastName: 'Trần Công Quang',
        email: 'trancongquangphu10@gmail.com',
        phone: '+84 915558610',
        avatar: 'https://i.pravatar.cc/150?img=12',
        address: {
            street: '36 Trần Quốc Toản',
            city: 'Đà Nẵng',
            country: 'Việt Nam',
            zipCode: '550000',
        },
        memberSince: '2023-01-15',
        totalOrders: 15,
        totalSpent: 4500000,
        orderHistory: [
            {
                id: 'ORD-2024-001',
                date: '2024-01-08',
                total: 450000,
                status: 'Processing',
                items: 3,
            },
            {
                id: 'ORD-2024-002',
                date: '2024-01-05',
                total: 780000,
                status: 'Shipping',
                items: 5,
            },
            {
                id: 'ORD-2023-015',
                date: '2023-12-28',
                total: 320000,
                status: 'Delivered',
                items: 2,
            },
            {
                id: 'ORD-2023-014',
                date: '2023-12-20',
                total: 890000,
                status: 'Delivered',
                items: 4,
            },
            {
                id: 'ORD-2023-013',
                date: '2023-12-15',
                total: 250000,
                status: 'Delivered',
                items: 1,
            },
            {
                id: 'ORD-2023-012',
                date: '2023-12-10',
                total: 150000,
                status: 'Cancelled',
                items: 1,
            },
            {
                id: 'ORD-2023-011',
                date: '2023-11-28',
                total: 560000,
                status: 'Delivered',
                items: 3,
            },
            {
                id: 'ORD-2023-010',
                date: '2023-11-15',
                total: 430000,
                status: 'Delivered',
                items: 2,
            },
        ],
    };

    getProfile(): Observable<UserProfile> {
        // Simulate API call with delay
        return of(this.mockProfile).pipe(delay(500));
    }

    updateProfile(profile: Partial<UserProfile>): Observable<UserProfile> {
        this.mockProfile = { ...this.mockProfile, ...profile };
        return of(this.mockProfile).pipe(delay(300));
    }

    updateAddress(address: Address): Observable<UserProfile> {
        this.mockProfile.address = address;
        return of(this.mockProfile).pipe(delay(300));
    }
}
