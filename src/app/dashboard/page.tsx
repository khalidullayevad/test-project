"use client";

import { useEffect, useState } from "react";
import styles from "./dashboard.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

type Order = {
    id: number;
    title: string;
    status: "new" | "in_progress" | "done";
    price: number;
};

export default function DashboardPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        // Заглушка: 6–10 моковых заказов
        setOrders([
            { id: 1, title: "Заказ №1", status: "new", price: 1200 },
            { id: 2, title: "Заказ №2", status: "in_progress", price: 800 },
            { id: 3, title: "Заказ №3", status: "done", price: 500 },
            { id: 4, title: "Заказ №4", status: "done", price: 2300 },
            { id: 5, title: "Заказ №5", status: "new", price: 700 },
            { id: 6, title: "Заказ №6", status: "in_progress", price: 1500 },
            { id: 7, title: "Заказ №7", status: "done", price: 900 },
        ]);
    }, []);

    return (
        <div className={styles.container}>
            <h1>Дашборд</h1>
            <h2>📦 Заказы</h2>

            <Swiper
                slidesPerView={3}
                spaceBetween={20}
                style={{ padding: "20px 0" }}
            >
                {orders.map((order) => (
                    <SwiperSlide key={order.id}>
                        <div className={styles.card}>
                            <h3>{order.title}</h3>
                            <p>💰 {order.price} ₸</p>
                            <p>
                                Статус:{" "}
                                <span
                                    className={`${styles.status} ${styles[order.status]}`}
                                >
                  {order.status}
                </span>
                            </p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
