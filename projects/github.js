import { repoConfig } from "../repo_config.js";
import stdlib from "../stdlib.json";

const standardLibraries = new Set(
    stdlib.map(name => name.toLowerCase().replace(/[-_.]+/g, "-"))
);
const API_URL = "https://portfolio-server-ox5m.onrender.com/repos";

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

export async function getRequirements(repo) {
    const owner = repo.owner.login;
    const name = repo.name;
    const branch = repo.default_branch;

    const treeUrl = `https://api.github.com/repos/${owner}/${name}/git/trees/${encodeURIComponent(branch)}?recursive=1`;

    const response = await fetch(treeUrl);

    if (response.status === 404) return null;

    if (!response.ok) {
        throw new Error(`${name}: HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.truncated) {
        console.warn(`${name}: Repository tree is incomplete`);
    }

    const paths = data.tree
        .filter(file =>
            file.type === "blob" &&
            file.path.split("/").pop() === "requirements.txt"
        )
        .map(file => file.path);

    if (paths.length === 0) return null;

    const contents = await Promise.all(
        paths.map(async path => {
            const encodedPath = path
                .split("/")
                .map(encodeURIComponent)
                .join("/");

            const url = `https://raw.githubusercontent.com/${owner}/${name}/${branch}/${encodedPath}`;

            const response = await fetch(url);

            if (!response.ok) {
                console.warn(`${name}/${path}: HTTP ${response.status}`);
                return "";
            }

            return await response.text();
        })
    );

    return contents.join("\n");
}

export async function getAllLibraries() {
    const repos = await getGitHubProjects();

    const libraries = {
        project: new Set(),
        experiment: new Set()
    };

    await Promise.all(
        repos.map(async repo => {
            const category = repo.category;

            if (!libraries[category]) return;

            const content = await getRequirements(repo).catch(() => null);

            if (!content) return;

            for (const line of content.split(/\r?\n/)) {
                const cleaned = line.trim();

                if (
                    !cleaned ||
                    cleaned.startsWith("#") ||
                    cleaned.startsWith("-")
                ) continue;

                const match = cleaned.match(/^([a-zA-Z0-9][a-zA-Z0-9._-]*)/);

                if (match) {
                    const library = match[1]
                        .toLowerCase()
                        .replace(/[-_.]+/g, "-");

                    if (standardLibraries.has(library)) continue;

                    libraries[category].add(library);
                }
            }
        })
    );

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

const documentationCache = new Map();

export async function getLibraryDocs(library) {
    if (documentationCache.has(library)) {
        return documentationCache.get(library);
    }

    const fallback = `https://pypi.org/project/${library}/`;

    try {
        const response = await fetch(
            `https://pypi.org/pypi/${encodeURIComponent(library)}/json`
        );

        if (!response.ok) return fallback;

        const data = await response.json();
        const urls = data.info.project_urls ?? {};

        const docs = Object.entries(urls).find(([key]) =>
            /documentation|docs/i.test(key)
        )?.[1];

        const homepage = Object.entries(urls).find(([key]) =>
            /homepage|home page/i.test(key)
        )?.[1];

        const url = docs || homepage || data.info.home_page || fallback;

        documentationCache.set(library, url);

        return url;

    } catch {
        return fallback;
    }
}