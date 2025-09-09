import { NextResponse } from 'next/server';
import { mockTransactions } from '@/lib/mock-data';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function GET() {
  await delay(300);
  return NextResponse.json(mockTransactions);
}
