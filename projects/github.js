import { repoConfig } from "../repo_config.js";

const BASE_URL = "https://portfolio-server-ox5m.onrender.com";

const API_URL = `${BASE_URL}/repos`;
const REQUIREMENTS_URL = `${BASE_URL}/requirements`;

const documentationCache = new Map();


// Repository retrieval

export async function getGitHubProjects() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Failed to fetch repositories: ${response.status}`);
    }

    const repos = await response.json();

    if (!Array.isArray(repos)) {
        throw new Error("Invalid repository data");
    }

    return repos
        .filter(repo => !repo.private)
        .map(repo => ({
            ...repo,
            category: repoConfig[repo.name]?.category ?? "project"
        }));
}


export async function getProjects() {
    const repos = await getGitHubProjects();

    return repos.filter(repo => repo.category === "project");
}


export async function getExperiments() {
    const repos = await getGitHubProjects();

    return repos.filter(repo => repo.category === "experiment");
}


// Library retrieval

export async function getAllLibraries() {
    const response = await fetch(REQUIREMENTS_URL);

    if (!response.ok) {
        throw new Error(`Failed to retrieve libraries: ${response.status}`);
    }

    const requirements = await response.json();

    const libraries = {
        project: new Set(),
        experiment: new Set()
    };

    for (const [repoName, dependencies] of Object.entries(requirements)) {
        const category = repoConfig[repoName]?.category ?? "project";

        if (!["project", "experiment"].includes(category)) continue;

        if (!Array.isArray(dependencies)) continue;

        for (const library of dependencies) {
            libraries[category].add(library);
        }
    }

    const uniqueLibraries = new Set([
        ...libraries.project,
        ...libraries.experiment
    ]);

    const documentation = Object.fromEntries(
        await Promise.all(
            [...uniqueLibraries].map(async library => [
                library,
                await getLibraryDocs(library)
            ])
        )
    );

    return {
        projects: [...libraries.project].sort(),
        experiments: [...libraries.experiment].sort(),
        documentation
    };
}


// Documentation retrieval

export async function getLibraryDocs(library) {
    if (documentationCache.has(library)) {
        return documentationCache.get(library);
    }

    const fallback = `https://pypi.org/project/${encodeURIComponent(library)}/`;

    try {
        const response = await fetch(
            `https://pypi.org/pypi/${encodeURIComponent(library)}/json`
        );

        if (!response.ok) {
            documentationCache.set(library, fallback);
            return fallback;
        }

        const data = await response.json();
        const urls = data.info.project_urls ?? {};

        const docs = Object.entries(urls).find(([key]) =>
            /documentation|docs/i.test(key)
        )?.[1];

        const homepage = Object.entries(urls).find(([key]) =>
            /homepage|home page/i.test(key)
        )?.[1];

        const url = [docs, homepage, data.info.home_page, fallback]
            .find(value => typeof value === "string" && /^https?:\/\//i.test(value));

        documentationCache.set(library, url);

        return url;

    } catch {
        return fallback;
    }
}