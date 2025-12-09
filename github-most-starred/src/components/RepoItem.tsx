import type { Repo } from "../types";

interface Props {
    repo: Repo;
}

export default function RepoItem({ repo }: Props) {
    return (
        <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${repo.full_name} on GitHub`}
            style={{
                display: "flex",
                flexDirection: "row",
                gap: 16,
                padding: 16,
                alignItems: "center",
                width: "100%",
                boxSizing: "border-box",
                color: "inherit",
                textDecoration: "none",
            }}
            className="repo-item"
        >
            <img
                src={repo.owner.avatar_url}
                alt="avatar"
                width={60}
                height={60}
                style={{ borderRadius: "50%", flexShrink: 0 }}
            />

            <div
                style={{
                    flex: 1,
                    minWidth: 0,
                }}
            >
                <h3
                    style={{
                        margin: 0,
                        fontSize: 16,
                        wordBreak: "break-word",
                    }}
                >
                    {repo.full_name}
                </h3>
                <p
                    style={{
                        margin: "4px 0 0 0",
                        fontSize: 14,
                        wordBreak: "break-word",
                        color: "#555",
                    }}
                >
                    {repo.description}
                </p>
            </div>

            <div
                style={{
                    width: 100,
                    textAlign: "center",
                    flexShrink: 0,
                }}
            >
                ⭐ <strong>{repo.stargazers_count}</strong>
            </div>
        </a>
    );
}
