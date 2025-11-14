"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type User = {
    login: string;
    id: number;
    avatar_url: string;
    html_url: string;
};

export default function useGitHubSearch() {
    const [results, setResults] = useState<User[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const debounceRef = useRef<number | null>(null);
    const lastQueryRef = useRef<string>("");
    const abortControllerRef = useRef<AbortController | null>(null);

    const doSearch = useCallback(async (query: string) => {
        if (!query) {
            setResults(null);
            setError(null);
            setLoading(false);
            return;
        }

lastQueryRef.current = query;
setLoading(true);
setError(null);
setResults(null);

if (abortControllerRef.current) {
    abortControllerRef.current.abort();
}
const ac = new AbortController();
abortControllerRef.current = ac;

try {
    const res = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(query)}`, {
        signal: ac.signal,
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text}`);
    }


    const json = await res.json();
    const items: User[] = (json.items || []).map((it: any) => ({
        login: it.login,
        id: it.id,
        avatar_url: it.avatar_url,
        html_url: it.html_url,
    }));


    setResults(items);
} catch (err: any) {
    if (err.name === "AbortError") return;
    setError(err instanceof Error ? err : new Error(String(err)));
} finally {
    setLoading(false);
}
}, []);


const search = useCallback((query: string) => {
    if (debounceRef.current) {
        window.clearTimeout(debounceRef.current);
    }
    debounceRef.current = window.setTimeout(() => doSearch(query), 500);
}, [doSearch]);

const clear = useCallback(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    if (abortControllerRef.current) abortControllerRef.current.abort();
    lastQueryRef.current = "";
    setResults(null);
    setLoading(false);
    setError(null);
}, []);

useEffect(() => {
    return () => {
        if (debounceRef.current) window.clearTimeout(debounceRef.current);
        if (abortControllerRef.current) abortControllerRef.current.abort();
    };
}, []);

return { results, loading, error, search, clear } as const;
}