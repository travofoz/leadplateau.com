import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateUnsubscribeCSV, getCSVFilename } from '@/lib/csv-export';

const prisma = new PrismaClient();

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format') || 'full'; // 'full' or 'hashed'
    const reason = searchParams.get('reason');
    const email = searchParams.get('email');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    // Validate format
    if (!['full', 'hashed'].includes(format)) {
      return NextResponse.json(
        { error: 'Invalid format. Use "full" or "hashed"' },
        { status: 400 }
      );
    }
    
    // Build where clause (same as GET route)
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
    
    // Fetch all matching records (no pagination for export)
    const unsubscribes = await prisma.unsubscribe.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    
    // Generate CSV
    const csvContent = generateUnsubscribeCSV(unsubscribes, format);
    const filename = getCSVFilename(format);
    
    // Return CSV file
    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
    
  } catch (error) {
    console.error('Error exporting unsubscribes:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}