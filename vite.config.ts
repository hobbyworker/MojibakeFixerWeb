import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, type Plugin } from "vitest/config";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const read = (path: string) => readFileSync(path, "utf8");
const { version } = JSON.parse(read(at("./package.json"))) as { version: string };

const banner = `/*! MojibakeFixerWeb v${version} | MIT License | (c) 2026 hobbyworker | https://github.com/hobbyworker/MojibakeFixerWeb
 *  Includes Svelte (MIT), the IBM437 table of Unicode, Inc. (Unicode License v3) and the order of Hangul syllables and
 *  Han characters counted in treebanks of Universal Dependencies (CC BY-SA 4.0). Third-party licenses: THIRD_PARTY_LICENSES.txt */`;

/** The package a bundled module came from, by its path under node_modules. */
const packageOf = (id: string) => /[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/.exec(id)?.[1];

/**
 * The packages that end up in the bundle, by name, each with the folder it was read from — the module's and the
 * worker's, which is built first (when the module's `new Worker(new URL(…))` is reached).
 */
const bundled = new Map<string, string>();

function collect(name: string): Plugin {
    return {
        name,
        apply: "build",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (output.type !== "chunk") continue;
                for (const id of output.moduleIds) {
                    const found = packageOf(id);
                    if (found && !bundled.has(found)) bundled.set(found, id.slice(0, id.indexOf(found) + found.length));
                }
            }
        },
    };
}

/**
 * The licences of what the bundle carries, written beside it: each package's, Unicode's for the IBM437 table, and the
 * treebanks' for the order of Hangul syllables and Han characters.
 */
function thirdPartyLicenses(): Plugin {
    return {
        name: "mojibake-fixer-third-party-licenses",
        apply: "build",
        generateBundle() {
            const licence = (name: string) => {
                const root = bundled.get(name)!;
                const file = ["LICENSE", "LICENSE.md", "LICENSE.txt", "license", "license.md"]
                    .map((each) => `${root}/${each}`)
                    .find((each) => existsSync(each));
                if (!file) this.error(`No licence file in ${name}`);
                const { version: its } = JSON.parse(read(`${root}/package.json`)) as { version: string };
                return `== ${name} ${its} ==\n\n${read(file)}`;
            };
            this.emitFile({
                type: "asset",
                fileName: "THIRD_PARTY_LICENSES.txt",
                source: [
                    "MojibakeFixerWeb bundles the following.",
                    ...[...bundled.keys()].sort().map(licence),
                    `== Unicode, Inc.: the IBM437 table (CP437.TXT) ==\n\n${read(at("./licenses/unicode.txt"))}`,
                    `== Universal Dependencies: the order of Hangul syllables and Han characters (five treebanks) ==\n\n${read(at("./licenses/universal-dependencies.txt"))}\n\n${read(at("./licenses/CC-BY-SA-4.0.txt"))}`,
                ].join("\n\n"),
            });
        },
    };
}

/** A chunk is found beside the module by a relative address, so it must import nothing — the page may rename the module. */
function chunksImportNothing(): Plugin {
    return {
        name: "mojibake-fixer-chunks-import-nothing",
        apply: "build",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (output.type === "chunk" && !output.isEntry && output.imports.length > 0)
                    this.error(`${output.fileName} imports ${output.imports.join(", ")}`);
            }
        },
    };
}

export default defineConfig({
    plugins: [svelte(), collect("mojibake-fixer-packages"), thirdPartyLicenses(), chunksImportNothing()],
    // The build's version, which storage writes into what it keeps.
    define: { __MOJIBAKE_FIXER_VERSION__: JSON.stringify(version) },
    // A port of its own; taken, it fails instead of moving.
    server: { port: 5196, strictPort: true },
    // The worker and the chunks are found beside the module (relative to import.meta.url), wherever the page serves it.
    base: "./",
    resolve: {
        alias: {
            $domain: at("./src/domain/index.ts"),
            $data: at("./src/data/index.ts"),
            $presentation: at("./src/presentation/index.ts"),
            $ui: at("./src/ui/index.ts"),
        },
    },
    build: {
        // One module that defines <mojibake-fixer>, its styles inside — a page loads it and places the element.
        lib: { entry: at("./src/app/main.ts"), formats: ["es"], fileName: () => "mojibake-fixer.js" },
        target: "es2022",
        cssCodeSplit: false,
        // Lib mode leaves an ES bundle unminified; the banner goes on after, or minifying would drop it.
        rolldownOptions: {
            output: { minify: true, chunkFileNames: "mojibake-fixer-[name]-[hash].js", postBanner: banner },
        },
    },
    worker: {
        format: "es",
        plugins: () => [collect("mojibake-fixer-worker-packages")],
        rolldownOptions: { output: { minify: true, entryFileNames: "mojibake-fixer-[name]-[hash].js" } },
    },
    test: {
        include: ["tests/**/*.test.ts"],
        environment: "node",
    },
});
