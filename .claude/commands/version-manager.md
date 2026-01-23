# Version Management Command

Manage project versions with semantic versioning (semver) commands.

## Description

This command provides utilities to manage project versions for your repository. It helps with:
- Checking current version from package.json
- Bumping versions (major, minor, patch)
- Creating version tags
- Updating package-lock.json
- Creating release commits

## Usage

```
/version <action> [options]

Available actions:
- current: Show current version from package.json
- bump [major|minor|patch]: Bump version by specified type
- set <version>: Set exact version number
- tag: Create git tag for current version
- release: Bump version and create tag in one command
```

## Examples

```
/version current           # Shows current version
/version bump patch        # Updates version from 1.0.0 to 1.0.1
/version bump minor        # Updates version from 1.0.1 to 1.0.2 to 1.1.0
/version set 2.0.0         # Explicitly sets version to 2.0.0
/version tag               # Creates git tag for current version
/version release patch     # Bumps patch version and creates git tag
```

## Implementation

1. **Check current version** from package.json
2. **Parse version** information and identify major.minor.patch components
3. **Apply action** based on input parameters
4. **Update package.json** with new version value
5. **Create git operations** - commit and tag the version change if needed

## Steps

The command will follow these steps:

```
1. Read package.json to get current version
2. Parse command arguments to determine action
3. Validate the requested version update
4. Update package.json with new version
5. Run npm install to update package-lock.json (if needed)
6. Create git commit with version changes
7. Add git tag matching the new version number
```

## Validation

- Ensures version numbers are valid semver format (e.g., 1.0.0)
- Performs git operations only after successful file updates
- Verifies the git repository is clean before making changes

## Prerequisites

- Git repository should be initialized
- package.json should exist in the root directory
- Node.js and npm should be installed
- Git should be available for tagging and commit operations
