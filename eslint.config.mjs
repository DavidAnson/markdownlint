// @ts-check

import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import eslintNodeTest from "eslint-node-test";
import eslintPackageJson from "eslint-package-json";
import eslintPluginJsdoc from "eslint-plugin-jsdoc";
import eslintPluginN from "eslint-plugin-n";
import eslintPluginRedos from "eslint-plugin-redos";
import eslintPluginRegexp from "eslint-plugin-regexp";
import eslintPluginStylistic from "@stylistic/eslint-plugin";
import eslintPluginUnicorn from "eslint-plugin-unicorn";

export default defineConfig(
  {
    "ignores": [
      "**/package.json"
    ],
    "plugins": {
      js,
      "jsdoc": eslintPluginJsdoc,
      "n": eslintPluginN,
      "node-test": eslintNodeTest,
      "regexp": eslintPluginRegexp,
      "unicorn": eslintPluginUnicorn,
      "@stylistic": eslintPluginStylistic
    },
    "extends": [
      "js/all",
      "jsdoc/recommended",
      "n/all",
      "node-test/all",
      "regexp/recommended",
      "unicorn/all",
      eslintPluginStylistic.configs.customize({
        "arrowParens": true,
        "braceStyle": "1tbs",
        "commaDangle": "never",
        "jsx": false,
        "quoteProps": "always",
        "quotes": "double",
        "semi": true
      })
    ],
    "linterOptions": {
      "reportUnusedDisableDirectives": true
    },
    "rules": {
      "@stylistic/indent": [ "error", 2 ],
      "@stylistic/indent-binary-ops": [ "off" ],
      "@stylistic/list-style": [ "error", {
        "overrides": {
          "{}": { "singleLine": { "spacing": "always" } },
          "[]": { "singleLine": { "spacing": "always" } }
        }
      } ],
      "@stylistic/operator-linebreak": [ "error", "after" ],
      "@stylistic/padded-blocks": "off",
      "@stylistic/space-before-function-paren": [ "error", "never" ],
      "capitalized-comments": "off",
      "complexity": "off",
      "func-style": "off",
      "id-length": "off",
      "jsdoc/tag-lines": [ "error", "never", { "startLines": 1 } ],
      "logical-assignment-operators": "off",
      "max-depth": "off",
      "max-lines-per-function": "off",
      "max-lines": "off",
      "max-params": "off",
      "max-statements": "off",
      "multiline-comment-style": [ "error", "separate-lines" ],
      "no-empty-function": "off",
      "no-implicit-coercion": "off",
      "no-inline-comments": [ "error", { "ignorePattern": " @type \\{.+\\} " } ],
      "no-magic-numbers": "off",
      "no-param-reassign": "off",
      "no-plusplus": "off",
      "no-ternary": "off",
      "no-undef-init": "off",
      "no-undefined": "off",
      "no-useless-assignment": "off",
      "n/no-sync": "off",
      "node-test/consistent-assert-throws-callback-style": "off",
      "node-test/consistent-test-filename": "off",
      "node-test/consistent-test-it": "off",
      "node-test/max-assertions": "off",
      "node-test/no-conditional-assertion": "off",
      "node-test/no-conditional-in-test": "off",
      "node-test/no-conditional-tests": "off",
      "node-test/no-constant-assertion": "off",
      "node-test/no-identical-assertion-arguments": "off",
      "node-test/no-import-test-files": "off",
      "node-test/prefer-async-await": "off",
      "node-test/prefer-lowercase-title": "off",
      "node-test/prefer-strict-assert": "off",
      "object-shorthand": "off",
      "one-var": "off",
      "prefer-arrow-callback": "off",
      "prefer-destructuring": "off",
      "prefer-named-capture-group": "off",
      "prefer-template": "off",
      "require-unicode-regexp": "off",
      "sort-imports": "off",
      "sort-keys": "off",
      "unicorn/better-regex": "off",
      "unicorn/consistent-arrow-return-style": "off",
      "unicorn/consistent-boolean-name": "off",
      "unicorn/consistent-function-scoping": "off",
      "unicorn/filename-case": "off",
      "unicorn/iteration-fallback-style": [ "error", "fallback" ],
      "unicorn/max-nested-calls": "off",
      "unicorn/name-replacements": "off",
      "unicorn/no-array-callback-reference": "off",
      "unicorn/no-asterisk-prefix-in-documentation-comments": "off",
      "unicorn/no-barrel-files": "off",
      "unicorn/no-break-in-nested-loop": "off",
      "unicorn/no-duplicate-loops": "off",
      "unicorn/no-array-front-mutation": "off",
      "unicorn/no-keyword-prefix": "off",
      "unicorn/no-negated-array-predicate": "off",
      "unicorn/no-new-array": "off",
      "unicorn/no-null": "off",
      "unicorn/no-unreadable-for-of-expression": "off",
      "unicorn/no-unsafe-dom-html": "off",
      "unicorn/no-useless-else": "off",
      "unicorn/no-useless-undefined": "off",
      "unicorn/prefer-at": "off",
      "unicorn/prefer-await": "off",
      "unicorn/prefer-continue": "off",
      "unicorn/prefer-dom-node-html-methods": "off",
      "unicorn/prefer-early-return": "off",
      "unicorn/prefer-error-is-error": "off",
      "unicorn/prefer-iterator-to-array": "off",
      "unicorn/prefer-promise-try": "off",
      "unicorn/prefer-string-raw": "off",
      "unicorn/prefer-string-replace-all": "off",
      "unicorn/prefer-string-slice": "off",
      "unicorn/prefer-switch": "off",
      "unicorn/prefer-temporal": "off",
      "unicorn/prevent-abbreviations": "off",
      "unicorn/single-line-block-comment-style": [ "error", "multiline", { "ignore": [ /^@type(?:def)? /u, /^node:coverage /u ] } ],
      "unicorn/switch-case-braces": [ "error", "avoid" ],
      "unicorn/try-complexity": "off",
      "vars-on-top": "off"
    },
    "settings": {
      "jsdoc": {
        "preferredTypes": {
          "object": "Object"
        }
      }
    }
  },
  {
    "ignores": [
      "demo/markdown-it.umd.min.js",
      "demo/markdownlint-browser.js",
      "demo/markdownlint-browser.min.js",
      "example/typescript/type-check-*",
      "test/resolve-module-webpack.cjs",
      "test-repos/**"
    ]
  },
  {
    "files": [
      "**/*.js",
      "**/*.cjs"
    ],
    "languageOptions": {
      "sourceType": "commonjs",
      "globals": {
        "__filename": "readonly",
        "module": "readonly",
        "require": "readonly"
      }
    }
  },
  {
    "files": [
      "demo/default.js"
    ],
    "languageOptions": {
      "globals": {
        "alert": "readonly",
        "document": "readonly",
        "navigator": "readonly",
        "window": "readonly"
      }
    },
    "rules": {
      "jsdoc/require-jsdoc": "off",
      "n/no-unsupported-features/node-builtins": "off",
      "no-invalid-this": "off",
      "no-shadow": "off",
      "no-var": "off",
      "unicorn/no-this-outside-of-class": "off",
      "unicorn/prefer-module": "off",
      "unicorn/prefer-query-selector": "off"
    }
  },
  {
    "files": [
      "example/*.cjs"
    ],
    "languageOptions": {
      "sourceType": "commonjs"
    },
    "rules": {
      "n/no-missing-require": "off",
      "no-console": "off",
      "no-invalid-this": "off"
    }
  },
  {
    "files": [
      "example/standalone.mjs"
    ],
    "rules": {
      "no-console": "off",
      "no-constant-condition": "off"
    }
  },
  {
    "files": [
      "demo/**/*.mjs",
      "schema/**/*.mjs",
      "test/**/*.mjs"
    ],
    "rules": {
      "n/no-unsupported-features/node-builtins": [ "error", { "allowExperimental": true } ],
      "unicorn/no-unsafe-string-replacement": "off"
    }
  },
  {
    "files": [
      "test/rules/**/*.js",
      "test/rules/**/*.cjs"
    ],
    "languageOptions": {
      "sourceType": "commonjs"
    },
    "rules": {
      "unicorn/prefer-module": "off"
    }
  },
  {
    "files": [
      "helpers/**/*.*js",
      "lib/**/*.*js"
    ],
    "plugins": {
      // @ts-ignore
      "redos": eslintPluginRedos
    },
    "rules": {
      "redos/no-vulnerable": [ "error", { "timeout": 120_000 } ]
    }
  },
  {
    "files": [
      "**/package.json"
    ],
    "ignores": [
      "test/typescript/package.json"
    ],
    "plugins": {
      "package-json": eslintPackageJson
    },
    "extends": [
      "package-json/all"
    ],
    "rules": {
      "package-json/dependency-version-range": [ "error", { "range": "exact" } ],
      "package-json/no-nested-exports": "off",
      "package-json/prefer-exports": "off",
      "package-json/prefer-files-field": "off",
      "package-json/prefer-side-effects-field": "off",
      "package-json/prefer-type-module": "off",
      "package-json/require-private": "off",
      "package-json/require-types-in-exports": "off",
      "package-json/sort-dependencies": "off",
      "package-json/sort-properties": "off",
      "package-json/sort-scripts": "off"
    }
  },
  {
    "files": [
      "test/**/package.json"
    ],
    "ignores": [
      "test/typescript/package.json"
    ],
    "rules": {
      "package-json/require-engines": "off"
    }
  }
);
