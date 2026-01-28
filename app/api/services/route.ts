import { NextResponse } from 'next/server';
import data from '@/lib/data.json';

export async function GET() {
    try {
        const services = data.services;
        return NextResponse.json(services);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, icon } = body;

        // Note: This endpoint no longer persists data since we're using static JSON
        // Returning success response for API compatibility
        const newService = {
            id: String(data.services.length + 1),
            title,
            description,
            icon,
            createdAt: new Date().toISOString(),
        };

        return NextResponse.json(newService, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create service' }, { status: 500 });
    }
}
