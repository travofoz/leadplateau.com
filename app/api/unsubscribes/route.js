import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import * as z from 'zod';
import { UNSUBSCRIBE_REASONS } from '@/lib/unsubscribe-reasons';

const prisma = new PrismaClient();

const unsubscribeSchema = z.object({
  email: z.string().email().max(100),
  reason: z.enum(UNSUBSCRIBE_REASONS),
  customReason: z.string().max(500).optional(),
  source: z.string().optional(),
});

function getClientIP(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const remoteAddr = request.headers.get('remote-addr');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  if (realIP) {
    return realIP;
  }
  if (remoteAddr) {
    return remoteAddr;
  }
  return null;
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate the input
    const validatedData = unsubscribeSchema.parse(body);
    
    // Get client IP and user agent
    const ipAddress = getClientIP(request);
    const userAgent = request.headers.get('user-agent');
    
    // Create the unsubscribe record in the database
    const unsubscribe = await prisma.unsubscribe.create({
      data: {
        email: validatedData.email,
        reason: validatedData.reason,
        customReason: validatedData.customReason || null,
        ipAddress: ipAddress,
        userAgent: userAgent,
        source: validatedData.source || 'website',
      },
    });

    return NextResponse.json(
      { 
        message: 'Unsubscribe processed successfully',
        id: unsubscribe.id 
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Error processing unsubscribe:', error);
    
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

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const reason = searchParams.get('reason');
    const email = searchParams.get('email');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    const skip = (page - 1) * limit;
    
    // Build where clause
    const where = {};
    
    if (reason && reason !== 'all') {
      where.reason = reason;
    }
    
    if (email) {
      where.email = {
        contains: email,
        mode: 'insensitive',
      };
    }
    
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) {
        where.createdAt.gte = new Date(startDate);
      }
      if (endDate) {
        where.createdAt.lte = new Date(endDate);
      }
    }
    
    const [unsubscribes, total] = await Promise.all([
      prisma.unsubscribe.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.unsubscribe.count({ where }),
    ]);

    return NextResponse.json({
      unsubscribes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
    
  } catch (error) {
    console.error('Error fetching unsubscribes:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}