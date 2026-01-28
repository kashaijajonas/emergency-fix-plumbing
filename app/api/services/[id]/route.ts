import { NextResponse } from 'next/server';
import data from '@/lib/data.json';

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> } // Params is a Promise in Next.js 15
) {
    try {
        const { id } = await params;
        // Note: This endpoint no longer persists changes since we're using static JSON
        // Returning success response for API compatibility
        return NextResponse.json({ message: 'Service deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { title, description, icon } = body;

        // Note: This endpoint no longer persists changes since we're using static JSON
        // Returning the updated service for API compatibility
        const service = data.services.find(s => s.id === id);

        if (!service) {
            return NextResponse.json({ error: 'Service not found' }, { status: 404 });
        }

        const updatedService = { ...service, title, description, icon };
        return NextResponse.json(updatedService);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update service' }, { status: 500 });
    }
}
