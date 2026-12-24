// src/lib/githubRelease.ts
import { get } from 'node:https';

export type GitHubAsset = {
  name: string;
  browser_download_url: string;
};

export type GitHubRelease = {
  tagName: string;
  assets: GitHubAsset[];
};

let cachedRelease: GitHubRelease | null = null;
let inFlight: Promise<GitHubRelease> | null = null;
let retryAfter = 0;

const unavailableRelease = (): GitHubRelease => ({ tagName: '', assets: [] });
const errorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

const requestLatestRelease = (): Promise<GitHubRelease> =>
  new Promise((resolve, reject) => {
    const request = get(
      'https://api.github.com/repos/mcgrizzz/Yomine/releases/latest',
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'yomine-docs-build',
        },
      },
      (response) => {
        const chunks: Buffer[] = [];

        response.on('data', (chunk: Buffer) => chunks.push(chunk));
        response.on('end', () => {
          if (response.statusCode !== 200) {
            reject(
              new Error(
                `GitHub returned ${response.statusCode ?? 'an unknown status'}`,
              ),
            );
            return;
          }

          try {
            const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            resolve({
              tagName: data.tag_name ?? '',
              assets: (data.assets ?? []) as GitHubAsset[],
            });
          } catch (error) {
            reject(error);
          }
        });
      },
    );

    request.setTimeout(10_000, () => {
      request.destroy(new Error('GitHub release request timed out'));
    });
    request.on('error', reject);
  });

const requestReleaseManifest = (
  url = 'https://github.com/mcgrizzz/Yomine/releases/latest/download/latest.json',
  redirectsLeft = 5,
): Promise<GitHubRelease> =>
  new Promise((resolve, reject) => {
    const request = get(url, (response) => {
      if (
        response.statusCode &&
        response.statusCode >= 300 &&
        response.statusCode < 400 &&
        response.headers.location &&
        redirectsLeft > 0
      ) {
        response.resume();
        resolve(
          requestReleaseManifest(
            new URL(response.headers.location, url).toString(),
            redirectsLeft - 1,
          ),
        );
        return;
      }

      const chunks: Buffer[] = [];
      response.on('data', (chunk: Buffer) => chunks.push(chunk));
      response.on('end', () => {
        if (response.statusCode !== 200) {
          reject(
            new Error(
              `Release manifest returned ${response.statusCode ?? 'an unknown status'}`,
            ),
          );
          return;
        }

        try {
          const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          const version = String(data.version ?? '').replace(/^v/i, '');
          const platforms = data.platforms ?? {};
          const platformKeys = [
            'windows-x86_64-nsis',
            'windows-x86_64-msi',
            'linux-x86_64-appimage',
            'linux-x86_64-deb',
            'linux-x86_64-rpm',
          ];
          const assets = platformKeys
            .map((key) => platforms[key]?.url)
            .filter((assetUrl): assetUrl is string => Boolean(assetUrl))
            .map((assetUrl) => ({
              name: decodeURIComponent(new URL(assetUrl).pathname.split('/').pop() ?? ''),
              browser_download_url: assetUrl,
            }));

          if (version) {
            const name = `Yomine_${version}_universal.dmg`;
            assets.push({
              name,
              browser_download_url: `https://github.com/mcgrizzz/Yomine/releases/download/v${version}/${name}`,
            });
          }

          if (!version || assets.length === 0) {
            reject(new Error('Release manifest did not contain a usable release'));
            return;
          }

          resolve({ tagName: `v${version}`, assets });
        } catch (error) {
          reject(error);
        }
      });
    });

    request.setTimeout(10_000, () => {
      request.destroy(new Error('Release manifest request timed out'));
    });
    request.on('error', reject);
  });

export async function getLatestRelease(): Promise<GitHubRelease> {
  if (cachedRelease) return cachedRelease;
  if (inFlight) return inFlight;
  if (Date.now() < retryAfter) return unavailableRelease();

  inFlight = (async () => {
    try {
      const release = await requestLatestRelease();
      cachedRelease = release;
      return release;
    } catch (error) {
      try {
        const release = await requestReleaseManifest();
        cachedRelease = release;
        return release;
      } catch (fallbackError) {
        retryAfter = Date.now() + 60_000;
        console.warn(
          `[github-release] Unable to load the latest release. API: ${errorMessage(error)}; manifest: ${errorMessage(fallbackError)}`,
        );
        return unavailableRelease();
      }
    } finally {
      inFlight = null;
    }
  })();

  return inFlight;
}
