# Commandes courantes de Bosco : make help les liste. Chaque cible passe par pnpm et Turborepo.
# Specs UI et cahier des charges (skills specs-ui et requirements-doc)
SPECS := specs
# Projet Cloudflare Pages du site des specs (le même que le workflow Specs)
SPECS_PROJECT ?= bosco-specs
SKILLS := .claude/skills
PROFILE ?= $(HOME)/.claude
BETA_DIR ?= $(HOME)/.cache/bosco/beta
# Projet Cloudflare Pages du site de documentation (le même que le workflow Docs)
DOCS_PROJECT ?= bosco
# Référence des contrôles limités aux paquets changés (make check-affected)
CHECK_BASE ?= origin/main

.DEFAULT_GOAL := help
.PHONY: help install dev start changelog desktop desktop-install desktop-package desktop-release desktop-package-install desktop-update beta android build check check-affected lint typecheck test format format-check e2e e2e-api e2e-web e2e-record e2e-clean storybook docs-dev docs-build docs-deploy docs-preview docs-screenshots claude-compat db-migration service-install mcp-install mcp-install-dev mcp-remove skills specs specs-site specs-deploy tokens tokens-check trace

help: ## List the commands
	@grep -E '^[a-z0-9-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN { FS = ":.*## " } { printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2 }'

install: ## Install the dependencies and the pinned skills
	pnpm install
	pnpm skills:install

dev: ## Start the service in development mode on http://127.0.0.1:4880 (web hot reload, data in .data/)
	pnpm dev

start: build ## Build, then start the service on http://127.0.0.1:4870 and open the overview
	node apps/api/dist/cli/main.js start

desktop: build ## Build, then open the desktop application (Linux, optional: the browser still works)
	pnpm --filter @bosco/desktop start

desktop-install: build ## Add Bosco to the applications menu, opening the desktop application of this repository
	pnpm --filter @bosco/desktop install-launcher

desktop-package: build ## Build the .deb package of the desktop application (service, interface and Node 26 included)
	pnpm --filter @bosco/desktop package

desktop-release: build ## Build the release files of the desktop application: .deb, AppImage and update files (clean checkout)
	pnpm --filter @bosco/desktop package --release --target deb --target AppImage

desktop-package-install: ## Install the .deb package built by make desktop-package (sudo)
	@# apt lit le paquet en tant que _apt, qui n'a pas accès au dossier personnel : il passe par un dossier temporaire lisible
	@dir=$$(mktemp -d) && chmod 755 $$dir && install -m 644 apps/desktop/out/bosco-desktop_*_amd64.deb $$dir/ && \
		sudo apt install --reinstall $$dir/bosco-desktop_*_amd64.deb; status=$$?; rm -rf $$dir; exit $$status

desktop-update: ## Pull the repository, rebuild the .deb package and install it over the running one (sudo)
	git pull --ff-only
	pnpm install --frozen-lockfile
	$(MAKE) desktop-package
	$(MAKE) desktop-package-install

beta: ## Build the .deb package of a branch in a clean worktree and install it over the running one (sudo; BRANCH=<local or origin branch>, the current one by default)
	@BETA_DIR="$(BETA_DIR)" BRANCH="$(BRANCH)" MAKE="$(MAKE)" sh scripts/beta.sh

# Outils Android dans le dossier personnel (JDK 17, SDK), comme les a installés le lot 4
JAVA_HOME ?= $(HOME)/.local/jdk-17
ANDROID_HOME ?= $(HOME)/Android/Sdk

changelog: ## Regenerate CHANGELOG.md from the conventional commits of main (git-cliff)
	pnpm exec git-cliff --output CHANGELOG.md

android: ## Build the Android application (APK in apps/mobile/android/app/build/outputs/apk/release)
	cd apps/mobile && CI=1 npx expo prebuild --platform android --clean --no-install
	cd apps/mobile/android && JAVA_HOME=$(JAVA_HOME) ANDROID_HOME=$(ANDROID_HOME) ./gradlew assembleRelease --build-cache

build: ## Build every package
	pnpm build

check: ## Lint, typecheck, test and build every package
	pnpm check

check-affected: ## Same checks, with the format, on the packages changed since CHECK_BASE (origin/main) and their dependents
	pnpm format:check
	TURBO_SCM_BASE=$(CHECK_BASE) pnpm turbo run lint typecheck test build --affected

lint: ## Lint every package (code, Gherkin scenarios, recordings)
	pnpm lint

typecheck: ## Typecheck every package
	pnpm typecheck

test: ## Run the Vitest tests and the Storybook stories
	pnpm test

format: ## Format the repository with Prettier
	pnpm format

format-check: ## Check the formatting
	pnpm format:check

e2e: e2e-api e2e-web ## Run both end-to-end suites

e2e-api: ## Run the API scenarios (replayed recordings)
	pnpm e2e:api

e2e-web: ## Run the web scenarios, desktop and mobile
	pnpm e2e:web

e2e-record: ## Record the missing outgoing calls of both suites, with the real accesses
	pnpm e2e:api:record
	pnpm e2e:web:record

e2e-clean: ## Remove the recordings no scenario uses
	pnpm e2e:clean

storybook: ## Start Storybook on http://localhost:6006
	pnpm storybook

docs-dev: ## Start the documentation site on http://127.0.0.1:4890
	pnpm docs:dev

docs-build: ## Build the documentation site as static pages (apps/docs/out)
	pnpm docs:build

docs-preview: docs-build ## Serve the static export as Cloudflare Pages would, on http://127.0.0.1:4891
	pnpm --filter @bosco/docs exec wrangler pages dev out --ip 127.0.0.1 --port 4891

docs-deploy: docs-build ## Deploy the documentation site to Cloudflare Pages (wrangler login, or CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID)
	pnpm --filter @bosco/docs exec wrangler pages deploy out --project-name=$(DOCS_PROJECT) --branch=main

docs-screenshots: build ## Take the screenshots of the documentation site from Bosco, on the storyline data
	pnpm --filter @bosco/e2e docs:screenshots

claude-compat: build ## Check the hooks and the piloted turns against the installed Claude Code (six short Haiku sessions)
	node e2e/compat/claude-code.ts

db-migration: ## Write the migration that brings the database to the entity schemas
	pnpm --filter @bosco/api db:migration

service-install: build ## Install Bosco as a systemd user service
	node apps/api/dist/cli/main.js service install

mcp-install: build ## Add the MCP server of Bosco (project context, proposed decisions) to a Claude Code profile (PROFILE=~/.claude by default)
	node apps/api/dist/cli/main.js mcp install --profile $(PROFILE)

mcp-install-dev: ## Same, pointed at the development service (make dev: port 4880, data in .data/)
	BOSCO_PORT=4880 BOSCO_DATA_DIR=$(CURDIR)/.data node apps/api/dist/cli/main.js mcp install --profile $(PROFILE)

mcp-remove: ## Remove the MCP server of Bosco from a Claude Code profile (PROFILE=~/.claude by default)
	node apps/api/dist/cli/main.js mcp remove --profile $(PROFILE)

skills: ## Reinstall the skills at the versions of skills-lock.json
	node scripts/install-skills.mjs --force

specs: ## Build the specs (specs/ui/site) and the requirements (specs/requirements/requirements.html)
	@node scripts/install-skills.mjs
	node $(SKILLS)/specs-ui/scripts/build.mjs $(SPECS)/ui
	node $(SKILLS)/requirements-doc/scripts/extract.mjs $(SPECS)/requirements
	node $(SKILLS)/requirements-doc/scripts/build.mjs $(SPECS)/requirements

specs-site: ## Assemble the static specs site in .specs-site, as the Specs workflow deploys it (status view included)
	@node scripts/install-skills.mjs
	node $(SKILLS)/specs-ui/scripts/build.mjs $(SPECS)/ui --status
	node $(SKILLS)/requirements-doc/scripts/build.mjs $(SPECS)/requirements
	rm -rf .specs-site
	node $(SKILLS)/specs-ui/scripts/stage.mjs $(SPECS) .specs-site --url https://specs.bosco.suitebase.dev
	printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > .specs-site/_headers

specs-deploy: specs-site ## Deploy the specs site to Cloudflare Pages (wrangler login, or CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID)
	pnpm --filter @bosco/docs exec wrangler pages deploy $(CURDIR)/.specs-site --project-name=$(SPECS_PROJECT) --branch=main

tokens: ## Copy the tokens of the specs (specs/ui) into the web app
	@node scripts/install-skills.mjs
	node $(SKILLS)/design-system/scripts/tokens.mjs apps/web --from $(SPECS)/ui

tokens-check: ## Check that the tokens copy is up to date with the specs
	@node scripts/install-skills.mjs
	node $(SKILLS)/design-system/scripts/tokens.mjs apps/web --check --from $(SPECS)/ui

trace: ## Show which acceptance criteria the tests cover, by feature, and the delivered screens with untested criteria
	@node scripts/install-skills.mjs
	node $(SKILLS)/requirements-doc/scripts/trace.mjs $(SPECS)/requirements
