
"use client";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useCallback } from "react";

export function useQueryState<T extends string>(key: string): [
        T | null,
    (v: T | null) => void
] {
    const pathname     = usePathname();
    const params       = useSearchParams();
    const router       = useRouter();

    const set = useCallback(
        (value: T | null) => {
            const next = new URLSearchParams(params.toString());
            value ? next.set(key, value) : next.delete(key);
            router.replace(`${pathname}?${next.toString()}`, { scroll: false });
        },
        [key, params, pathname, router]
    );

    return [params.get(key) as T | null, set];
}
