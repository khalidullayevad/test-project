import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/db";
import { createContact } from "@/lib/bitrix";

export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json();

        // валидация
        if (!email || !password || !name) {
            return NextResponse.json({ error: "Все поля обязательны" }, { status: 400 });
        }

        if (password.length < 6 || !/[A-Z]/.test(password) || !/\d/.test(password)) {
            return NextResponse.json({ error: "Пароль должен быть ≥6 символов, содержать цифру и заглавную букву" }, { status: 400 });
        }

        // хэшируем пароль
        const hashedPassword = await bcrypt.hash(password, 10);

        // создаём контакт в Bitrix
        const bitrix = await createContact(name, email);
        const bitrixId = bitrix.result;

        // сохраняем в БД
        const stmt = db.prepare("INSERT INTO users (email, password, name, bitrix_id) VALUES (?, ?, ?, ?)");
        stmt.run(email, hashedPassword, name, bitrixId);

        return NextResponse.json({ success: true });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
