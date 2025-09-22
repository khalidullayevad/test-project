"use client";

import { useState, useEffect } from "react";
import styles from "./profile.module.scss";

export default function ProfilePage() {
    const [user, setUser] = useState<{ name: string; email: string; bitrix_id: string } | null>(null);
    const [form, setForm] = useState({ name: "", email: "" });
    const [isEditing, setIsEditing] = useState(false);
    const [error, setError] = useState("");

    // загружаем профиль
    useEffect(() => {
        (async () => {
            const res = await fetch("/api/profile");
            if (res.ok) {
                const data = await res.json();
                setUser(data);
                setForm({ name: data.name, email: data.email });
            }
        })();
    }, []);

    // обновление профиля
    const handleSave = async () => {
        if (!form.name || !form.email.includes("@")) {
            setError("Введите корректные данные");
            return;
        }
        setError("");

        const res = await fetch("/api/profile", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await res.json();
        if (res.ok) {
            setUser({ ...user!, ...form });
            setIsEditing(false);
        } else {
            setError(data.error || "Ошибка обновления");
        }
    };

    if (!user) return <p className={styles.loading}>Загрузка...</p>;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <img
                    src="https://i.pravatar.cc/150?img=3"
                    alt="avatar"
                    className={styles.avatar}
                />
                <input
                    className={styles.input}
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    disabled={!isEditing}
                />
                <input
                    className={styles.input}
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    disabled={!isEditing}
                />

                {error && <p className={styles.error}>{error}</p>}

                {!isEditing ? (
                    <button className={styles.button} onClick={() => setIsEditing(true)}>
                        Редактировать
                    </button>
                ) : (
                    <button
                        className={styles.button}
                        onClick={handleSave}
                        disabled={!form.name || !form.email.includes("@")}
                    >
                        Сохранить
                    </button>
                )}
            </div>
        </div>
    );
}
