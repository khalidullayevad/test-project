import { NextResponse } from "next/server";
import db from "@/db";
import jwt from "jsonwebtoken";

// секрет для JWT
const JWT_SECRET = process.env.JWT_SECRET || "secret123";

export async function GET(req: Request) {
    try {
        // читаем токен из cookie
        const cookie = req.headers.get("cookie") || "";
        const token = cookie.split("token=")[1];

        if (!token) {
            return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
        }

        // проверяем JWT
        const decoded: any = jwt.verify(token, JWT_SECRET);

        // ищем пользователя в БД
        const stmt = db.prepare("SELECT id, name, email, bitrix_id FROM users WHERE email = ?");
        const user = stmt.get(decoded.email);

        if (!user) {
            return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });
        }

        return NextResponse.json(user);
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const cookie = req.headers.get("cookie") || "";
        const token = cookie.split("token=")[1];
        if (!token) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

        const decoded: any = jwt.verify(token, JWT_SECRET);
        const { name, email } = await req.json();

        if (!name || !email) {
            return NextResponse.json({ error: "Все поля обязательны" }, { status: 400 });
        }

        // обновляем в БД
        const stmt = db.prepare("UPDATE users SET name = ?, email = ? WHERE email = ?");
        stmt.run(name, email, decoded.email);

        // TODO: обновить контакт в Bitrix (через createContact или updateContact)

        return NextResponse.json({ success: true });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
