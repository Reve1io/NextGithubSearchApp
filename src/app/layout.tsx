"use client";
import React from "react";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru">
        <head />
        <body>
        <div style={{ maxWidth: 900, margin: "24px auto", padding: 12 }}>
            <header style={{ marginBottom: 20, display: "flex", gap: 12, alignItems: "center" }}>
                <h1 style={{ margin: 0, fontSize: 22 }}>GitHub User Search</h1>
                <nav>
                    <Link href="/">Поиск</Link>
                </nav>
            </header>
            <main>{children}</main>
        </div>
        </body>
        </html>
    );
}