# Changelog

## [0.5.0](https://github.com/looker-open-source/looker-skills/compare/looker-skills-v0.4.0...looker-skills-v0.5.0) (2026-12-08)


### Features

* add complete LookML view for users ([680a21e](https://github.com/looker-open-source/looker-skills/commit/680a21e9275df352c524d56c17c7ad2061d8cbf3))
* **skills:** add create-looker-viz generator skill and examples ([3b15374](https://github.com/looker-open-source/looker-skills/commit/3b1537479c18242057944be79a3684df4d37132f))
* **skills:** add Looker & BigQuery 3-pillar healthcheck skills and Transcriber rubric ([766037d](https://github.com/looker-open-source/looker-skills/commit/766037d03a2440c232f072d0de0d28b5266c5179))
* **skills:** add looker-architect master developer skill ([17a42f3](https://github.com/looker-open-source/looker-skills/commit/17a42f3bdeab9b232d4ecb02fb40dfa2fe524884))
* **skills:** add looker-audit skill for instance performance and health checks ([e8a8ede](https://github.com/looker-open-source/looker-skills/commit/e8a8edee50890df87a654f9a92afff5404ed99ca))
* **skills:** add looker-ca-agent-create and looker-ca-agent-optimize skills ([#43](https://github.com/looker-open-source/looker-skills/issues/43)) ([7d77ba7](https://github.com/looker-open-source/looker-skills/commit/7d77ba75a72a0b32b46891089a668979c4e90a49))


### Bug Fixes

* **authenticating-looker-cli:** document SSH port forwarding for remote OAuth ([92107a2](https://github.com/looker-open-source/looker-skills/commit/92107a2c090f70294870a9d47791abd549bf3fc7))
* **ci:** pass owner to create-github-app-token for org-level installation ([df370c5](https://github.com/looker-open-source/looker-skills/commit/df370c58b75c2b07e244316d6c836682c20374aa))
* **create-looker-viz:** address PR review feedback on templates, CLI, and SKILL.md ([db4c77d](https://github.com/looker-open-source/looker-skills/commit/db4c77d1515cc576a23fc2b29f6dca472c25fbbf))
* **create-looker-viz:** elevate and clarify critical Looker API syntax ([e385e8f](https://github.com/looker-open-source/looker-skills/commit/e385e8f21b79e6742b12937789c5a9da37144dfc))
* **create-looker-viz:** enforce strict behavioral constraints for planning and refactoring ([b45468f](https://github.com/looker-open-source/looker-skills/commit/b45468fd8471a7e82a1725182982c154f80c9cdc))
* **looker-custom-viz:** incorporate Round-2 parallel & adversarial evaluation fixes ([27e4bef](https://github.com/looker-open-source/looker-skills/commit/27e4bef02699cd510d1f74bd3fdf922521944dc9))
* **looker-healthcheck:** fix broken looker-cli download URL in CI workflow ([793b329](https://github.com/looker-open-source/looker-skills/commit/793b32950546c856362cb4107119489e48a64a11))
* **looker-healthcheck:** fix lookmlmodel and health vacuum CLI commands ([1c986d3](https://github.com/looker-open-source/looker-skills/commit/1c986d3be1c6d5f076e320bf64f4b691b033e666))
* **looker-performance-optimizer:** use sql_trigger instead of sql_trigger_value for datagroups ([c2f6843](https://github.com/looker-open-source/looker-skills/commit/c2f6843177e13b65cb5d961a897af506119715f1))
* **lookml-reviewer:** flag wildcard view includes in model files and explicit join relationships ([3dccb1b](https://github.com/looker-open-source/looker-skills/commit/3dccb1b1d3ef29b2fb3c647b716bb2e67c537315))
* **skills:** correct incremental PDT syntax and the cold-start protocol ([eae35c2](https://github.com/looker-open-source/looker-skills/commit/eae35c2d5cec2e4168687b338483e0426d02bfb1))
* **skills:** read BigQuery query plans from the job, not via EXPLAIN ([ee3a231](https://github.com/looker-open-source/looker-skills/commit/ee3a2319f75cbf74046fec51e2b5b81f46807a14))
* **skills:** read the plan of the job that already ran first ([6e64295](https://github.com/looker-open-source/looker-skills/commit/6e6429543f0c2ee52d94de2480b2ca33022755ea))
* **skills:** resolve BigQuery INFORMATION_SCHEMA, looker-cli, system__activity, and SDT routing issues in PR [#44](https://github.com/looker-open-source/looker-skills/issues/44) ([d474c75](https://github.com/looker-open-source/looker-skills/commit/d474c750128a3c7fd186606330e939a1fcf80d2c))
* **skills:** treat the PoP date filter as a half-open range ([4b8b8e6](https://github.com/looker-open-source/looker-skills/commit/4b8b8e6d687c32ac1f0186f031661dc69dc372dd))
* **skills:** use validate_project as the MCP LookML validation step ([690a535](https://github.com/looker-open-source/looker-skills/commit/690a5359a1a7623d6a81b6f4bc8f9e1f28f0bc15))
* **using-looker-cli:** use positional args for session update and api payloads ([1d9fa61](https://github.com/looker-open-source/looker-skills/commit/1d9fa613958a1873263d4fcf15988842a32689c2))

## [0.4.0](https://github.com/looker-open-source/looker-skills/compare/looker-skills-v0.3.0...looker-skills-v0.4.0) (2026-07-23)


### Features

* using-looker-cli skill ([47d6742](https://github.com/looker-open-source/looker-skills/commit/47d6742717429d9b60d4dd8c2d41798e908b7bc4))


### Bug Fixes

* add license and metadata to frontmatter ([2634ff3](https://github.com/looker-open-source/looker-skills/commit/2634ff33f08b70ac7e98e3d0df2b4a1ee4e68db4))

## [0.3.0](https://github.com/looker-open-source/looker-skills/compare/looker-skills-v0.2.0...looker-skills-v0.3.0) (2026-07-15)


### Features

* add looker-performance-optimizer skill ([e913e9b](https://github.com/looker-open-source/looker-skills/commit/e913e9b8e90cc858905eccda5233141992959e75))
* skill to setup Looker MCP server ([422b9de](https://github.com/looker-open-source/looker-skills/commit/422b9de95dfd6418c650ac59d8f0bb3a040863ce))


### Bug Fixes

* Fixes for quality issues ([b9d8b51](https://github.com/looker-open-source/looker-skills/commit/b9d8b5176007c7e9041b15c6a47edee260bb9c27))

## [0.2.0](https://github.com/looker-open-source/looker-skills/compare/looker-skills-v0.1.2...looker-skills-v0.2.0) (2026-07-01)


### Features

* evolve derived table skills to evaluate and nudge towards… ([#13](https://github.com/looker-open-source/looker-skills/issues/13)) ([c530d1b](https://github.com/looker-open-source/looker-skills/commit/c530d1b7efee1db49851a04563ce946adfd191a8))
* **onboarding:** add pre-flight checks to Looker onboarding workflow ([91ea320](https://github.com/looker-open-source/looker-skills/commit/91ea3201d6eb32a80c25c8c5e8b76ee07e4c33d2))
* **plugins:** add plugin configurations for Antigravity, Claude Code, and Codex ([e972191](https://github.com/looker-open-source/looker-skills/commit/e9721911974264381e5325b49e8a926852aecf7e))
* **plugins:** configure release-please to sync plugin manifest versions ([6a56eac](https://github.com/looker-open-source/looker-skills/commit/6a56eacc7ed6951e334664ff9d74f8ab6a1aa2a9))
* **skills:** add looker developer onboarding skills ([3afdeac](https://github.com/looker-open-source/looker-skills/commit/3afdeacef9151123fe2ae9db394c171c1fb70394))
* **skills:** update installing-looker-cli to download binaries from looker-cli GitHub releases ([8c890a3](https://github.com/looker-open-source/looker-skills/commit/8c890a3175b21f6099303e7d740f6863e6a838d5))


### Bug Fixes

* remove monorepo config from release-please-config ([2532ebf](https://github.com/looker-open-source/looker-skills/commit/2532ebfcee8139f48370a4088b6c68a5fe9007fc))

## [0.1.2](https://github.com/looker-open-source/looker-skills/compare/looker-skills-v0.1.1...looker-skills-v0.1.2) (2026-06-09)


### Bug Fixes

* Fix publish action ([da56a1f](https://github.com/looker-open-source/looker-skills/commit/da56a1ff280642924ddb3eb12e64cb9958702067))

## [0.1.1](https://github.com/looker-open-source/looker-skills/compare/looker-skills-v0.1.0...looker-skills-v0.1.1) (2026-06-09)


### Features

* Fix publish automation ([b2cab49](https://github.com/looker-open-source/looker-skills/commit/b2cab4969bbaff2f4314d662c3290d9af80522e0))

## 0.1.0 (2026-06-09)


### Features

* Initial release ([bdfd816](https://github.com/looker-open-source/looker-skills/commit/bdfd816b25a71426c5e51a70e5954b0c3dab4079))
