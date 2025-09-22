import { NextResponse } from "next/server";
import db from "@/db";
import { updateContact } from "@/lib/bitrix";

export async function POST(req: Request) {
    try {
        const { name, email, bitrixId } = await req.json();

        if (!name || !email || !bitrixId) {
            return NextResponse.json({ error: "Все поля обязательны" }, { status: 400 });
        }

        // обновляем контакт в Bitrix
        const bitrix = await updateContact(bitrixId, { NAME: name, EMAIL: [{ VALUE: email, VALUE_TYPE: "WORK" }] });
        if (!bitrix.result) {
            return NextResponse.json({ error: "Не удалось обновить контакт в Bitrix" }, { status: 500 });
        }

        // обновляем в SQLite
        const stmt = db.prepare("UPDATE users SET name = ?, email = ? WHERE bitrix_id = ?");
        stmt.run(name, email, bitrixId);

        return NextResponse.json({ success: true });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
