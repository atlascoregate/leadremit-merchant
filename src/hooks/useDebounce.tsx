import { useCallback, useEffect } from "react";

type EffectCallback = () => void;
type DependencyList = ReadonlyArray<any>;

interface UseDebouncedEffectProps {
    effect: EffectCallback;
    delay: number;
    deps: DependencyList;
}

export const useDebouncedEffect = ({
    effect,
    delay,
    deps,
}: UseDebouncedEffectProps) => {
    const callback = useCallback(effect, deps);

    useEffect(() => {
        const handler = setTimeout(() => {
            callback();
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [callback, delay]);
};
