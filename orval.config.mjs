import { defineConfig } from "orval";

export default defineConfig({
    petstoreZod: {
        input: {
            target: "petstore.yaml",
        },
        output: {
            target: "src/generated/endpoints",
            fileExtension: ".zod.ts",
            mode: "tags-split",
            client: "zod",
        },
        hooks: {
            afterAllFilesWrite: [
                `node -e "require('fs').writeFileSync('afterAllFilesWrite.txt', process.argv.slice(1).join('\\n'))"`,
            ],
        },
    },
});
