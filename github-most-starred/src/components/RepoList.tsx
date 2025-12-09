import { useEffect, useState } from "react";
import RepoItem from "./RepoItem";
import type { Repo, GitHubResponse } from "../types";

const BASE_URL =
    "https://api.github.com/search/repositories?sort=stars&order=desc";

export default function RepoList() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const getTenDaysAgo = () => {
        const date = new Date();
        date.setDate(date.getDate() - 10);
        return date.toISOString().split("T")[0];
    };

    const fetchRepos = async () => {
        if (loading) return;
        setLoading(true);

        const date = getTenDaysAgo();
        const url = `${BASE_URL}&q=created:>${date}&page=${page}`;
        console.log("Fetching:", url);

        const res = await fetch(url);
        const data: GitHubResponse = await res.json();

        setRepos((prev) => [...prev, ...data.items]);
        setLoading(false);
    };

    useEffect(() => {
        fetchRepos();
    }, [page]);

    // Infinite scroll logic
    useEffect(() => {
        const handleScroll = () => {
            const reachedBottom =
                window.innerHeight + document.documentElement.scrollTop >=
                document.documentElement.offsetHeight - 200;

            if (reachedBottom && !loading) {
                setPage((p) => p + 1);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading]);

    return (
        <div>
            {repos.map((repo) => (
                <RepoItem key={repo.id} repo={repo} />
            ))}

            {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
        </div>
    );
}
