#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get command line arguments
const args = process.argv.slice(2);
const action = args[0];
const param = args[1];

// Path to package.json
const packagePath = path.join(process.cwd(), 'package.json');

// Read package.json
let packageJson;
try {
  const packageData = fs.readFileSync(packagePath, 'utf8');
  packageJson = JSON.parse(packageData);
} catch (error) {
  console.error('Error reading package.json:', error.message);
  process.exit(1);
}

// Helper function to validate semver
function isValidSemver(version) {
  const semverRegex = /^(\d+)\.(\d+)\.(\d+)$/;
  return semverRegex.test(version);
}

// Helper function to increment version
function incrementVersion(currentVersion, type) {
  const [major, minor, patch] = currentVersion.split('.').map(Number);

  switch(type) {
    case 'major':
      return `${major + 1}.0.0`;
    case 'minor':
      return `${major}.${minor + 1}.0`;
    case 'patch':
      return `${major}.${minor}.${patch + 1}`;
    default:
      throw new Error(`Invalid version type: ${type}`);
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

      const newBumpVersion = incrementVersion(packageJson.version, param);
      packageJson.version = newBumpVersion;

      // Write updated version back to package.json
      fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

      console.log(`Version bumped from ${incrementVersion(newBumpVersion, param === 'major' ? 'major' : param === 'minor' ? 'minor' : 'patch') - 1} to ${newBumpVersion}`);

      // Update package-lock.json
      try {
        execSync('npm install --package-lock-only', { stdio: 'inherit' });
        console.log('Updated package-lock.json');
      } catch (error) {
        console.warn('Could not update package-lock.json:', error.message);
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

      const oldVersion = packageJson.version;
      packageJson.version = param;

      // Write updated version back to package.json
      fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

      console.log(`Version set from ${oldVersion} to ${param}`);

      // Update package-lock.json
      try {
        execSync('npm install --package-lock-only', { stdio: 'inherit' });
        console.log('Updated package-lock.json');
      } catch (error) {
        console.warn('Could not update package-lock.json:', error.message);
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
        console.error('Failed to create git tag:', error.message);
        process.exit(1);
      }

      break;

    case 'release':
      if (!param || !['major', 'minor', 'patch'].includes(param)) {
        console.error('Invalid release type. Use: major, minor, or patch');
        process.exit(1);
      }

      // First bump the version
      const newReleaseVersion = incrementVersion(packageJson.version, param);
      packageJson.version = newReleaseVersion;

      // Write updated version back to package.json
      fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

      console.log(`Version bumped to ${newReleaseVersion}`);

      // Update package-lock.json
      try {
        execSync('npm install --package-lock-only', { stdio: 'inherit' });
        console.log('Updated package-lock.json');
      } catch (error) {
        console.warn('Could not update package-lock.json:', error.message);
      }

      // Create git tag
      try {
        const tagName = `v${newReleaseVersion}`;
        execSync(`git tag ${tagName}`, { stdio: 'inherit' });
        console.log(`Git tag ${tagName} created`);
      } catch (error) {
        console.error('Failed to create git tag:', error.message);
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
  console.error('Error executing command:', error.message);
  process.exit(1);
}