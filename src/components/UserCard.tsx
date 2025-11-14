"use client";
import React from "react";
import Link from "next/link";
import styles from "../styles/UserCard.module.css";

type User = {
    login: string;
    id: number;
    avatar_url: string;
    html_url: string;
};

export default function UserCard({ user }: { user: User }) {
    return (
        <div className={styles.card}>
            <img src={user.avatar_url} alt={user.login} className={styles.avatar} />
            <div className={styles.info}>
                <h3>{user.login}</h3>
                <div className={styles.links}>
                    <a href={user.html_url} target="_blank" rel="noreferrer">
                        GitHub
                    </a>
                    <Link href={`/users/${encodeURIComponent(user.login)}`}>Подробнее</Link>
                </div>
            </div>
        </div>
    );
}