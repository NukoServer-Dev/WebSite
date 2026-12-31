"use client";

import { useEffect, useState } from "react";

export default function Members() {
    const [categorys, setCategorys] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    async function loadServices() {
        try {
            const res = await fetch("/api/members");
            const json = await res.json();

            const categories = await Promise.all(
                json.categorys.map(async (category: any) => ({
                    ...category,
                    services: await Promise.all(
                        category.services.map(async (service: any) => {
                            if (!service.user_id) {
                                return service;
                            }

                            try {
                                const avatarRes = await fetch(
                                    `/api/members/avatar?uid=${encodeURIComponent(service.user_id)}`
                                );

                                if (!avatarRes.ok) {
                                    return service;
                                }

                                const avatarJson = await avatarRes.json();

                                return {
                                    ...service,
                                    icon_url: avatarJson.avatar_url || service.icon_url
                                };
                            } catch {
                                return service;
                            }
                        })
                    )
                }))
            );

            setCategorys(categories);
        } catch (error) {
            console.error("Failed to load members:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadServices();
    }, []);

    return (
        <div>
            <h1 className="text-3xl">スタッフ一覧</h1>
            <p className="pt-3 mb-5"></p>

            {loading ? (
                "ロード中.."
            ) : categorys.length > 0 ? (
                categorys.map((category) => (
                    <section key={category.name}>
                        <h3 className="text-2xl border-b">
                            {category.name}
                        </h3>

                        <div className="flex flex-wrap gap-4">
                            {category.services.map((service: any) => (
                                <a href={service.url} key={service.name}>
                                    <div className="p-4">
                                        <h3 className="text-2xl">
                                            {service.name}
                                        </h3>

                                        <p className="border-b mb-3">
                                            {service.description}
                                        </p>

                                        <img
                                            className="h-30 w-30 rounded-3xl object-cover"
                                            src={service.icon_url}
                                            alt={`${service.name} avatar`}
                                        />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>
                ))
            ) : (
                "スタッフがいません。"
            )}
        </div>
    );
}