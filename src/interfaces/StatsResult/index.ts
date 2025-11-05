import type { Result } from "../Result";

export interface IStatsResult {
    results: Result[] | null;
    setResults: React.Dispatch<React.SetStateAction<Result[] | null>>;
}