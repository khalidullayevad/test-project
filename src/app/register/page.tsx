"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./register.module.scss";

type FormData = {
    name: string;
    email: string;
    password: string;
};

export default function RegisterPage() {
    const { register, handleSubmit, formState: { errors, isValid } } = useForm<FormData>({ mode: "onChange" });
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const onSubmit = async (data: FormData) => {
        setError(null);
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const json = await res.json();

            if (!res.ok) {
                setError(json.error || "Ошибка регистрации");
            } else {
                router.push("/route.ts");
            }
        } catch {
            setError("Ошибка сети");
        }
    };

    return (
        <div className={styles.container}>
            <h1>Регистрация</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    placeholder="Имя"
                    {...register("name", { required: "Имя обязательно" })}
                />
                {errors.name && <p>{errors.name.message}</p>}

                <input
                    type="email"
                    placeholder="Email"
                    {...register("email", { required: "Email обязателен" })}
                />
                {errors.email && <p>{errors.email.message}</p>}

                <input
                    type="password"
                    placeholder="Пароль"
                    {...register("password", {
                        required: "Пароль обязателен",
                        minLength: { value: 6, message: "Минимум 6 символов" },
                        validate: {
                            hasUpper: v => /[A-Z]/.test(v) || "Нужна заглавная буква",
                            hasDigit: v => /\d/.test(v) || "Нужна цифра",
                        },
                    })}
                />
                {errors.password && <p>{errors.password.message}</p>}

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={!isValid}>Зарегистрироваться</button>
            </form>
        </div>
    );
}
