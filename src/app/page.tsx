"use client";
import React, { useState } from "react";
import useGitHubSearch from "../hooks/useGitHubSearch";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";
import styles from "../styles/Search.module.css";

export default function Page() {
    const [query, setQuery] = useState("");
    const { results, loading, error, search, clear } = useGitHubSearch();

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        search(query.trim());
    };

    return (
        <div>
            <form className={styles.searchForm} onSubmit={onSubmit}>
                <input
                    className={styles.input}
                    placeholder="Введите логин GitHub..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <div className={styles.buttons}>
                    <button type="submit" className={styles.button}>
                        Найти
                    </button>
                    <button
                        type="button"
                        className={styles.buttonSecondary}
                        onClick={() => {
                            setQuery("");
                            clear();
                        }}
                    >
                        Очистить
                    </button>
                </div>
            </form>
            {loading && <Loader />}
            {error && (
                <div className={styles.error}>Ошибка: {error.message || String(error)}</div>
            )}
            {!loading && !error && results && results.length === 0 && (
                <div className={styles.empty}>Ничего не найдено</div>
            )}
            <div className={styles.grid}>
                {results && results.map((u) => <UserCard key={u.id} user={u} />)}
            </div>
        </div>
    );
}