import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request, { params }) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID' },
        { status: 400 }
      );
    }
    
    const unsubscribe = await prisma.unsubscribe.findUnique({
      where: { id },
    });
    
    if (!unsubscribe) {
      return NextResponse.json(
        { error: 'Unsubscribe record not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(unsubscribe);
    
  } catch (error) {
    console.error('Error fetching unsubscribe:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID' },
        { status: 400 }
      );
    }
    
    try {
      await prisma.unsubscribe.delete({
        where: { id },
      });
      
      return NextResponse.json(
        { message: 'Unsubscribe record deleted successfully' },
        { status: 200 }
      );
      
    } catch (error) {
      if (error.code === 'P2025') {
        return NextResponse.json(
          { error: 'Unsubscribe record not found' },
          { status: 404 }
        );
      }
      throw error;
    }
    
  } catch (error) {
    console.error('Error deleting unsubscribe:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}