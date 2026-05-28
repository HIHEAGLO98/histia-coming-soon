const internationalization = {
  "locales": [
    "fr",
    "en"
  ],
  "requiredLocales": [
    "fr",
    "en"
  ],
  "strictMode": "inclusive",
  "defaultLocale": "fr"
};
const routing = {
  "mode": "prefix-no-default",
  "storage": {
    "cookies": [
      {
        "name": "INTLAYER_LOCALE",
        "attributes": {}
      }
    ],
    "headers": [
      {
        "name": "x-intlayer-locale"
      }
    ]
  },
  "basePath": ""
};
const editor = {
  "editorURL": "http://localhost:8000",
  "cmsURL": "https://app.intlayer.org",
  "backendURL": "https://back.intlayer.org",
  "port": 8000,
  "enabled": false,
  "dictionaryPriorityStrategy": "local_first",
  "liveSync": false,
  "liveSyncPort": 4000,
  "liveSyncURL": "http://localhost:4000"
};
const log = {
  "mode": "default",
  "prefix": "\u001b[38;5;239m[intlayer] \u001b[0m"
};
const system = {
  "baseDir": "D:\\Dev\\nextjs\\histia-coming-soon",
  "moduleAugmentationDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\types",
  "unmergedDictionariesDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\unmerged_dictionary",
  "remoteDictionariesDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\remote_dictionary",
  "dictionariesDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\dictionary",
  "dynamicDictionariesDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\dynamic_dictionary",
  "fetchDictionariesDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\fetch_dictionary",
  "typesDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\types",
  "mainDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\main",
  "configDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\config",
  "cacheDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\cache",
  "tempDir": "D:\\Dev\\nextjs\\histia-coming-soon\\.intlayer\\tmp"
};
const content = {
  "fileExtensions": [
    ".content.ts",
    ".content.js",
    ".content.cjs",
    ".content.mjs",
    ".content.json",
    ".content.json5",
    ".content.jsonc",
    ".content.tsx",
    ".content.jsx",
    ".content.md",
    ".content.mdx",
    ".content.yaml",
    ".content.yml"
  ],
  "contentDir": [
    "D:\\Dev\\nextjs\\histia-coming-soon\\"
  ],
  "codeDir": [
    "D:\\Dev\\nextjs\\histia-coming-soon"
  ],
  "excludedPath": [
    "**/node_modules/**",
    "**/dist/**",
    "**/build/**",
    "**/.intlayer/**",
    "**/.next/**",
    "**/.nuxt/**",
    "**/.expo/**",
    "**/.vercel/**",
    "**/.turbo/**",
    "**/.tanstack/**"
  ],
  "watch": true
};
const ai = {};
const dictionary = {
  "fill": true,
  "contentAutoTransformation": false,
  "location": "local",
  "importMode": "static"
};
const build = {
  "mode": "auto",
  "minify": false,
  "purge": false,
  "traversePattern": [
    "**/*.{tsx,ts,js,mjs,cjs,jsx,vue,svelte,astro}",
    "!**/node_modules/**",
    "!**/dist/**",
    "!**/build/**",
    "!**/.intlayer/**",
    "!**/.next/**",
    "!**/.nuxt/**",
    "!**/.expo/**",
    "!**/.vercel/**",
    "!**/.turbo/**",
    "!**/.tanstack/**",
    "!**/*.config.*",
    "!**/*.test.*",
    "!**/*.spec.*",
    "!**/*.stories.*",
    "!**/*.d.ts",
    "!**/*.d.ts.map",
    "!**/*.map"
  ],
  "outputFormat": [
    "esm",
    "cjs"
  ],
  "cache": true,
  "checkTypes": false
};
const compiler = {
  "enabled": true,
  "dictionaryKeyPrefix": "",
  "noMetadata": false,
  "saveComponents": false
};
const configuration = { internationalization, routing, editor, log, system, content, ai, dictionary, build, compiler };

module.exports.internationalization = internationalization;
module.exports.routing = routing;
module.exports.editor = editor;
module.exports.log = log;
module.exports.system = system;
module.exports.content = content;
module.exports.ai = ai;
module.exports.dictionary = dictionary;
module.exports.build = build;
module.exports.compiler = compiler;
module.exports = configuration;
