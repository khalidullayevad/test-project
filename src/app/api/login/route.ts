import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "@/db";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret"; // лучше вынести в .env

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: "Заполните все поля" },
                { status: 400 }
            );
        }

        // ищем пользователя в БД
        const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

        if (!user) {
            return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });
        }

        // проверка пароля
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return NextResponse.json({ error: "Неверный пароль" }, { status: 401 });
        }

        // генерируем JWT
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        const response = NextResponse.json({ success: true });

        // сохраняем токен в httpOnly cookie
        response.cookies.set("token", token, {
            httpOnly: true,
            path: "/",
            maxAge: 60 * 60, // 1 час
        });

        return response;
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
