#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

interface PackageJson {
  version: string;
  [key: string]: any;
}

// Get command line arguments
const args: string[] = process.argv.slice(2);
const action: string = args[0];
const param: string = args[1];

// Path to package.json
const packagePath = path.join(process.cwd(), 'package.json');

// Read package.json
let packageJson: PackageJson;
try {
  const packageData = fs.readFileSync(packagePath, 'utf8');
  packageJson = JSON.parse(packageData);
} catch (error) {
  console.error('Error reading package.json:', error instanceof Error ? error.message : String(error));
  process.exit(1);
}

// Helper function to validate semver
function isValidSemver(version: string): boolean {
  const semverRegex = /^(\d+)\.(\d+)\.(\d+)$/;
  return semverRegex.test(version);
}

// Helper function to increment version
function incrementVersion(currentVersion: string, type: string): string {
  const [major, minor, patch] = currentVersion.split('.').map(Number);
  const parts = currentVersion.split('.');

  switch(type) {
    case 'major':
      return `${parseInt(parts[0]) + 1}.0.0`;
    case 'minor':
      return `${parts[0]}.${parseInt(parts[1]) + 1}.0`;
    case 'patch':
      return `${parts[0]}.${parts[1]}.${parseInt(parts[2]) + 1}`;
    default:
      throw new Error(`Invalid version type: ${type}`);
  }
}

// Get current git status to check if repo is clean
function isGitRepoClean() {
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' });
    return status.trim() === '';
  } catch (error) {
    // If not in a git repo, consider it clean
    return true;
  }
}

// Execute the requested action
try {
  switch(action) {
    case 'current':
      console.log(packageJson.version);
      break;

    case 'bump':
      if (!param || !['major', 'minor', 'patch'].includes(param)) {
        console.error('Invalid bump type. Use: major, minor, or patch');
        process.exit(1);
      }

      const oldVersion = packageJson.version;
      const newBumpVersion = incrementVersion(packageJson.version, param);
      packageJson.version = newBumpVersion;

      // Write updated version back to package.json
      fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

      console.log(`Version bumped from ${oldVersion} to ${newBumpVersion}`);

      // Update package-lock.json
      try {
        execSync('npm install --package-lock-only', { stdio: 'inherit' });
        console.log('Updated package-lock.json');
      } catch (error) {
        console.warn('Could not update package-lock.json:', error instanceof Error ? error.message : String(error));
      }

      // Create git commit
      try {
        execSync(`git add package.json package-lock.json`, { stdio: 'inherit' });
        execSync(`git commit -m "chore: bump version from ${oldVersion} to ${newBumpVersion}"`, { stdio: 'inherit' });
        console.log('Created git commit with version bump');
      } catch (error) {
        console.warn('Could not create git commit:', error instanceof Error ? error.message : String(error));
      }

      break;

    case 'set':
      if (!param) {
        console.error('Please provide a version to set');
        process.exit(1);
      }

      if (!isValidSemver(param)) {
        console.error('Invalid version format. Use semver format: X.Y.Z');
        process.exit(1);
      }

      const oldSetVersion = packageJson.version;
      packageJson.version = param;

      // Write updated version back to package.json
      fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

      console.log(`Version set from ${oldSetVersion} to ${param}`);

      // Update package-lock.json
      try {
        execSync('npm install --package-lock-only', { stdio: 'inherit' });
        console.log('Updated package-lock.json');
      } catch (error) {
        console.warn('Could not update package-lock.json:', error instanceof Error ? error.message : String(error));
      }

      // Create git commit
      try {
        execSync(`git add package.json package-lock.json`, { stdio: 'inherit' });
        execSync(`git commit -m "chore: set version from ${oldSetVersion} to ${param}"`, { stdio: 'inherit' });
        console.log('Created git commit with version set');
      } catch (error) {
        console.warn('Could not create git commit:', error instanceof Error ? error.message : String(error));
      }

      break;

    case 'tag':
      const currentVersion = packageJson.version;
      if (!isValidSemver(currentVersion)) {
        console.error('Current version is not in valid semver format');
        process.exit(1);
      }

      try {
        const tagName = `v${currentVersion}`;
        execSync(`git tag ${tagName}`, { stdio: 'inherit' });
        console.log(`Git tag ${tagName} created`);
      } catch (error) {
        console.error('Failed to create git tag:', error instanceof Error ? error.message : String(error));
        process.exit(1);
      }

      break;

    case 'release':
      if (!param || !['major', 'minor', 'patch'].includes(param)) {
        console.error('Invalid release type. Use: major, minor, or patch');
        process.exit(1);
      }

      if (!isGitRepoClean()) {
        console.error('Git repository has uncommitted changes. Please commit or stash them before releasing.');
        process.exit(1);
      }

      const oldReleaseVersion = packageJson.version;
      // First bump the version
      const newReleaseVersion = incrementVersion(packageJson.version, param);
      packageJson.version = newReleaseVersion;

      // Write updated version back to package.json
      fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

      console.log(`Version bumped from ${oldReleaseVersion} to ${newReleaseVersion}`);

      // Update package-lock.json
      try {
        execSync('npm install --package-lock-only', { stdio: 'inherit' });
        console.log('Updated package-lock.json');
      } catch (error) {
        console.warn('Could not update package-lock.json:', error instanceof Error ? error.message : String(error));
      }

      // Create git commit
      try {
        execSync(`git add package.json package-lock.json`, { stdio: 'inherit' });
        execSync(`git commit -m "chore: release version ${newReleaseVersion}"`, { stdio: 'inherit' });
        console.log('Created git commit with release');
      } catch (error) {
        console.warn('Could not create git commit:', error instanceof Error ? error.message : String(error));
      }

      // Create git tag
      try {
        const tagName = `v${newReleaseVersion}`;
        execSync(`git tag ${tagName}`, { stdio: 'inherit' });
        console.log(`Git tag ${tagName} created`);
      } catch (error) {
        console.error('Failed to create git tag:', error instanceof Error ? error.message : String(error));
        process.exit(1);
      }

      break;

    default:
      console.error(`Unknown action: ${action}`);
      console.log(`
Usage: node version-manager.js <action> [options]

Available actions:
- current: Show current version from package.json
- bump [major|minor|patch]: Bump version by specified type
- set <version>: Set exact version number
- tag: Create git tag for current version
- release: Bump version and create tag in one command
      `);
      process.exit(1);
  }
} catch (error) {
  console.error('Error executing command:', error instanceof Error ? error.message : String(error));
  process.exit(1);
}