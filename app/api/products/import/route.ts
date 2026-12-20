import { NextResponse } from 'next/server';
import { importProducts } from '@/lib/storage';

// Accepts a JSON array of rows shaped like:
// { KODEBARANG: null, KEMASAN: "2 KRTN", NAMABARANG: "...", KODESUPLIER: "..." }
// and merges them into the products table (matched by NAMABARANG/title).
export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!Array.isArray(body)) {
      return NextResponse.json({ error: 'Expected a JSON array of products' }, { status: 400 });
    }

    const items = body
      .map((row: Record<string, unknown>) => ({
        title: row && typeof row.NAMABARANG === 'string' ? row.NAMABARANG.trim() : '',
        kemasan: row && row.KEMASAN != null ? String(row.KEMASAN).trim() : null,
        kodeSupplier: row && row.KODESUPLIER != null ? String(row.KODESUPLIER).trim() : null,
      }))
      .filter((item) => item.title);

    if (!items.length) {
      return NextResponse.json(
        { error: 'No valid rows found (each row needs a NAMABARANG value)' },
        { status: 400 }
      );
    }

    const result = await importProducts(items);
    return NextResponse.json({ success: true, total: items.length, ...result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to import products';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
