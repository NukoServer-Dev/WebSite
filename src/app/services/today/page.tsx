"use client";

import { useEffect, useState } from "react";

type Memory = {
    title: string;
    description: string;
};

type News = {
    year: number;
    era: string;
    contents: string;
};

export default function TodayInfoPage() {
    const [month, setMonth] = useState<number | null>(null);
    const [day, setDay] = useState<number | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [memories, setMemories] = useState<Memory[]>([]);
    const [news, setNews] = useState<News[]>([]);

    useEffect(() => {
        async function fetchTodayInfo() {
            try {
                const now = new Date();

                const currentMonth = now.getMonth() + 1;
                const currentDay = now.getDate();

                setMonth(currentMonth);
                setDay(currentDay);

                const date =
                    String(currentMonth).padStart(2, "0") +
                    String(currentDay).padStart(2, "0");

                const res = await fetch(`/api/today/${date}`);

                if (!res.ok) {
                    throw new Error("情報の取得に失敗しました。");
                }

                const todayInfo = await res.json();

                const results =
                    todayInfo.pageProps.todayResponse.results;

                setMemories(results.memories ?? []);
                setNews(results.news ?? []);

            } catch (err) {
                console.error(err);
                setError(
                    err instanceof Error
                        ? err.message
                        : "予期しないエラーが発生しました。"
                );
            } finally {
                setIsLoading(false);
            }
        }

        fetchTodayInfo();
    }, []);

    if (isLoading) {
        return <p>ロード中...</p>;
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    return (
        <div>
            <h1 className="text-3xl">
                🗓️{month}月{day}日
                <br />
                「{memories[0]?.title ?? "記念日情報なし"}」
            </h1>

            <p className="pt-3 mb-5">
                {memories[0]?.description ?? ""}
            </p>

            <div>
                <h2 className="text-2xl">📺ニュース</h2>

                {news.length > 0 ? (
                    <ul className="list-disc list-outside pl-5 space-y-1">
                        {news.map((item, index) => (
                            <li key={`${item.era}-${index}`}>
                                <h2>
                                    {item.year}年 {item.era}
                                </h2>
                                <p>{item.contents}</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>ニュースはありません。</p>
                )}
            </div>

            <br />

            <h2 className="text-2xl">🧑‍💻開発者向け情報</h2>
            <br />

            <a
                href="https://today-api.nuko-server.xyz/docs"
                className="bg-gray-600 p-3 rounded-sm text-white"
            >
                🔗記念日API
            </a>
        </div>
    );
}