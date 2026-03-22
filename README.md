# pi-jj-suite

A meta-package for installing and activating the full `pi-jj-suite`.

## What this package does

- installs the shared registry package
- installs and activates workspace lifecycle commands
- installs and activates managed agent commands
- installs and activates dashboard commands
- installs and activates multi-model review commands
- provides one meta-package install path for the full suite

This package is meant for users who want the whole suite enabled together rather than installing each package one by one.

## Included packages

- `pi-jj-shared`
- `pi-jj-workspaces`
- `pi-jj-agents`
- `pi-jj-dashboard`
- `pi-jj-review`

## Install

From this repo directory:

```bash
pi install .
```

After publishing:

```bash
pi install npm:pi-jj-suite
```

## Commands added by the meta-package

### `/jj-suite-packages`
List the suite packages activated by `pi-jj-suite`.

All commands from the included packages are also activated.

## Tool

### `jj_suite_packages`
List the suite packages activated by the meta-package.

## Local source development

For source-based local development, you can either install the meta-package directly or install the underlying packages individually.

Useful patterns:

```bash
pi install ./pi-jj-suite
```

Or per package:

```bash
pi install ./pi-jj-shared
pi install ./pi-jj-workspaces
pi install ./pi-jj-agents
pi install ./pi-jj-dashboard
pi install ./pi-jj-review
```

If a local source setup does not have `pi-jj-shared` installed as a package yet, the suite packages also support:

```bash
export PI_JJ_SHARED_PATH=/path/to/pi-jj-shared/extensions/jj-shared/lib/index.ts
```

## Distribution notes

- The suite packages now export stable extension entrypoints for package-to-package composition.
- `pi-jj-suite` composes those exported entrypoints instead of relying on repo-relative imports.
- `pi-jj-shared` continues to export its library API at the package root and its extension at `pi-jj-shared/extension`.

## Development

```bash
npm run check
npm run pack:dry-run
```

## Notes

- This package is an installer/activator, not a new source of truth.
- Canonical suite state still lives in `pi-jj-shared`.
- Review prompts/templates remain owned by `pi-jj-review`.
