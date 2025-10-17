module.exports = {
  root: true,
  extends: ["next/core-web-vitals", "prettier"],
  settings: {
    next: {
      rootDir: ["apps/web/"]
    }
  },
  parserOptions: {
    tsconfigRootDir: __dirname,
    project: ["./apps/web/tsconfig.json"]
  },
  ignorePatterns: [
    "node_modules",
    ".next",
    "dist",
    "build",
    "services/ml/.venv",
    "services/ml/dist",
    "services/ml/build"
  ]
};
