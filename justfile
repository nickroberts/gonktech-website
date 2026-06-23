# GonkTech website — task runner (thin wrappers over pnpm scripts).
# `just` with no args lists recipes.

default:
    @just --list

# Install dependencies
install:
    pnpm install

# Start the dev server
dev:
    pnpm dev

# Production build -> dist/
build:
    pnpm build

# Preview the production build
preview:
    pnpm preview

# Type-check + Astro diagnostics
check:
    pnpm check

# Format all files in place
fmt:
    pnpm format

# Verify formatting without writing
fmt-check:
    pnpm run format:check

# Lint (and auto-fix)
lint:
    pnpm lint

lint-fix:
    pnpm run lint:fix

# Regenerate the OpenGraph image -> public/og-image.png
og:
    pnpm og

# Everything CI / pre-commit enforces
ci: fmt-check lint check

# Install git pre-commit hooks (prek)
hooks:
    prek install

# Run all pre-commit hooks against every file
hooks-all:
    prek run --all-files
