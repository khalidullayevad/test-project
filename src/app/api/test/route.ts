import { NextResponse } from "next/server";
import { createContact } from "../../../lib/bitrix";


export async function GET() {
    try {
        const result = await createContact("Test User", "test@example.com");
        return NextResponse.json(result);
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
