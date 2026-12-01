"use client";

import { useEffect, useState } from "react";

export default function TodayInfoPage(){
    const [month, setMonth] = useState(1);
    const [day, setDay] = useState(1);

    const [isLoading, setIsLoading] = useState(true);
    const [memories, setMemories] = useState([{
        "title": "タイトル",
        "description": "説明"
    }]);
    const [news, setNews] = useState([
        {
            "year": 2000,
            "era": "なにこれ",
            "contents": "ここに説明"
        }
    ])

    async function fetchTodayInfo() {
        setIsLoading(true);

        const now = new Date();

        setMonth(now.getMonth() + 1);
        setDay(now.getDate());

        const res = await fetch("/api/today/" + String(month).padStart(2, '0') + String(day).padStart(2, '0'));

        if (res.status != 200) {
            alert("取得に失敗しました。")
            return;
        }

        const todayInfo = await res.json();

        const pageProps = todayInfo.pageProps;
        const todayResponse = pageProps.todayResponse;
        const results = todayResponse.results;

        setMemories(results.memories);
        setNews(results.news);

        setIsLoading(false);
    }

    useEffect(() => {
        fetchTodayInfo();
    }, []);

    return (
        <div>
            {!isLoading ? <div>
                <h1 className="text-3xl">🗓️{month}月{day}日<br/>「{memories[0].title}」</h1>
                <p className="pt-3 mb-5">{memories[0].description}</p>

                <div>
                    <h2 className="text-2xl">📺ニュース</h2>
                    {news.length > 0 ? (
                        <ul className="list-disc list-outside pl-5 space-y-1">{news.map((item) => (
                            <li key={item.era}>
                                <h2>{item.year}年 {item.era}</h2>
                                <p>{item.contents}</p>
                            </li>
                        ))}</ul>
                    ) : "ロード中.."}
                </div>

                <br/>
                <h2 className="text-2xl">🧑‍💻開発者向け情報</h2><br/>
                <a href="https://today-api.nuko-server.xyz/docs" className="bg-gray-600 p-3 rounded-sm text-white">🔗記念日API</a>
            </div> : <span>ロード中..</span>}
        </div>
    );
}