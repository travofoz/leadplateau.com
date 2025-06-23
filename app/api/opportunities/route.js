import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import * as z from 'zod';

const prisma = new PrismaClient();

const opportunitySchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().min(10).max(5000),
  category: z.string().min(2).max(100),
  company: z.string().min(2).max(200),
  contactName: z.string().optional(),
  contactEmail: z.string().email().optional(),
  requirements: z.string().optional(),
  compensation: z.string().optional(),
  location: z.string().optional(),
  isActive: z.boolean().optional(),
  featured: z.boolean().optional(),
  expiresAt: z.string().optional(),
});

// GET /api/opportunities - Fetch opportunities
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const active = searchParams.get('active');
    
    const skip = (page - 1) * limit;
    
    let where = {};
    
    if (category) where.category = category;
    if (featured !== null) where.featured = featured === 'true';
    if (active !== null) where.isActive = active !== 'false'; // Default to active
    
    // Only show non-expired opportunities for public API
    where.OR = [
      { expiresAt: null },
      { expiresAt: { gt: new Date() } }
    ];

    const [opportunities, total] = await Promise.all([
      prisma.partnerOpportunity.findMany({
        where,
        orderBy: [
          { featured: 'desc' },
          { createdAt: 'desc' }
        ],
        skip,
        take: limit,
      }),
      prisma.partnerOpportunity.count({ where }),
    ]);

    return NextResponse.json({
      opportunities,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
    
  } catch (error) {
    console.error('Error fetching opportunities:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/opportunities - Create new opportunity (admin only)
export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate the input
    const validatedData = opportunitySchema.parse(body);
    
    // Parse expiresAt if provided
    let expiresAt = null;
    if (validatedData.expiresAt) {
      expiresAt = new Date(validatedData.expiresAt);
    }
    
    // Create the opportunity in the database
    const opportunity = await prisma.partnerOpportunity.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        category: validatedData.category,
        company: validatedData.company,
        contactName: validatedData.contactName || null,
        contactEmail: validatedData.contactEmail || null,
        requirements: validatedData.requirements || null,
        compensation: validatedData.compensation || null,
        location: validatedData.location || null,
        isActive: validatedData.isActive ?? true,
        featured: validatedData.featured ?? false,
        expiresAt,
      },
    });

    return NextResponse.json(
      { 
        message: 'Opportunity created successfully',
        opportunity 
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Error creating opportunity:', error);
    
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