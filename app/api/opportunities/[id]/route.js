import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import * as z from 'zod';

const prisma = new PrismaClient();

const opportunityUpdateSchema = z.object({
  title: z.string().min(5).max(200).optional(),
  description: z.string().min(20).max(5000).optional(),
  category: z.string().min(2).max(100).optional(),
  company: z.string().min(2).max(200).optional(),
  contactName: z.string().optional(),
  contactEmail: z.string().email().optional(),
  requirements: z.string().optional(),
  compensation: z.string().optional(),
  location: z.string().optional(),
  isActive: z.boolean().optional(),
  featured: z.boolean().optional(),
  expiresAt: z.string().optional(),
});

// GET /api/opportunities/[id] - Get single opportunity
export async function GET(request, { params }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid opportunity ID' },
        { status: 400 }
      );
    }

    const opportunity = await prisma.partnerOpportunity.findUnique({
      where: { id },
    });

    if (!opportunity) {
      return NextResponse.json(
        { error: 'Opportunity not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ opportunity });
    
  } catch (error) {
    console.error('Error fetching opportunity:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/opportunities/[id] - Update opportunity (admin only)
export async function PUT(request, { params }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid opportunity ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    
    // Validate the input
    const validatedData = opportunityUpdateSchema.parse(body);
    
    // Parse expiresAt if provided
    let updateData = { ...validatedData };
    if (validatedData.expiresAt) {
      updateData.expiresAt = new Date(validatedData.expiresAt);
    }
    
    // Update the opportunity in the database
    const opportunity = await prisma.partnerOpportunity.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      message: 'Opportunity updated successfully',
      opportunity
    });
    
  } catch (error) {
    console.error('Error updating opportunity:', error);
    
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Opportunity not found' },
        { status: 404 }
      );
    }
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation error',
          details: error.errors 
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/opportunities/[id] - Delete opportunity (admin only)
export async function DELETE(request, { params }) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid opportunity ID' },
        { status: 400 }
      );
    }

    await prisma.partnerOpportunity.delete({
      where: { id },
    });

    return NextResponse.json({
      message: 'Opportunity deleted successfully',
    });
    
  } catch (error) {
    console.error('Error deleting opportunity:', error);
    
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Opportunity not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}