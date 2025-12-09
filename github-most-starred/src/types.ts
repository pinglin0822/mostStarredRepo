export interface Owner {
  login: string;
  avatar_url: string;
}

export interface Repo {
  id: number;
  full_name: string;
  description: string;
  stargazers_count: number;
  owner: Owner;
  html_url: string;
}

export interface GitHubResponse {
  items: Repo[];
}
