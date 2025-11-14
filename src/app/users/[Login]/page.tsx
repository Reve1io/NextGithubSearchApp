import React from "react";
import styles from "../../../styles/UserPage.module.css";
import BackButton from "../../../components/BackButton";

type GitHubUserFull = {
    login: string;
    id: number;
    avatar_url: string;
    html_url: string;
    name?: string | null;
    company?: string | null;
    blog?: string | null;
    location?: string | null;
    email?: string | null;
    bio?: string | null;
    public_repos?: number;
    followers?: number;
    following?: number;
    created_at?: string;
};

export default async function UserPage({ params }: { params: Promise<{ Login: string }> }) {
    const { Login } = await params;
    const res = await fetch(`https://api.github.com/users/${Login}`);
    if (!res.ok) {
        return <div className={styles.error}>Ошибка загрузки: {res.status}</div>;
    }

    const user: GitHubUserFull = await res.json();

    return (
        <div className={styles.container}>
            <BackButton />
            <div className={styles.card}>
                <img src={user.avatar_url} alt={user.login} className={styles.avatar} />
                <h2>{user.name || user.login}</h2>
                <a href={user.html_url} target="_blank" rel="noreferrer">
                    @{user.login}
                </a>
                <div className={styles.grid}>
                    <div className={styles.row}><strong>Био:</strong><span>{user.bio || "—"}</span></div>
                    <div className={styles.row}><strong>Компания:</strong><span>{user.company || "—"}</span></div>
                    <div className={styles.row}><strong>Локация:</strong><span>{user.location || "—"}</span></div>
                    <div className={styles.row}><strong>Сайт:</strong><span>{user.blog || "—"}</span></div>
                    <div className={styles.row}><strong>Публичные репозитории:</strong><span>{user.public_repos ?? "—"}</span></div>
                    <div className={styles.row}><strong>Подписчики:</strong><span>{user.followers ?? "—"}</span></div>
                    <div className={styles.row}><strong>Подписки:</strong><span>{user.following ?? "—"}</span></div>
                    <div className={styles.row}><strong>Зарегистрирован:</strong><span>{user.created_at ? new Date(user.created_at).toLocaleString() : "—"}</span></div>
                </div>
            </div>
        </div>
    );
}