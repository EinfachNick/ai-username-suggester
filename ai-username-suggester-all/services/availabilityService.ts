import { Platform } from '../types';
import { platformConstraints } from './platformData';

// Switched to a more reliable proxy to fix "Failed to fetch" errors.
const PROXY_URL = 'https://corsproxy.io/?';

/**
 * Uses a CORS proxy to fetch a URL. Optimistically assumes availability on any error.
 * @param url The target URL to check.
 * @returns A promise that resolves to `true` (available) unless the target URL returns a successful 2xx status, in which case it returns `false` (taken).
 */
const checkWithProxy = async (url: string): Promise<boolean> => {
  const proxyUrl = `${PROXY_URL}${encodeURIComponent(url)}`;
  try {
    const response = await fetch(proxyUrl);
    // A successful response (2xx status) means the page/profile exists.
    if (response.ok) {
      return false; // Taken
    }
    // Any other status (404, 500, etc.) is treated as available.
    return true; // Assume available
  } catch (error) {
    // If the fetch itself fails (e.g., network error), also assume available.
    console.warn(`Proxy check for ${url} failed, assuming available. Error:`, error);
    return true; // Assume available
  }
};

/**
 * Uses a CORS proxy to fetch a URL pessimistically. Assumes taken on any error except for a clear 404.
 * Handles fetch errors by assuming 'available' as per user request for Facebook checks.
 * @param url The target URL to check.
 * @returns A promise that resolves to `true` (available) if the target URL returns a 404 status or a fetch error occurs. Any other status returns `false` (taken).
 */
const checkWithProxyPessimistic = async (url: string): Promise<boolean> => {
  const proxyUrl = `${PROXY_URL}${encodeURIComponent(url)}`;
  try {
    const response = await fetch(proxyUrl);
    // A 404 response is the clearest signal that a page/profile does not exist.
    if (response.status === 404) {
      return true; // Available
    }
    // Any other status (200 OK, redirects, server errors)
    // implies the username is unavailable or the status is uncertain.
    return false; // Assume taken
  } catch (error) {
    // A "Failed to fetch" error, especially for Facebook, often means the proxy
    // was blocked or the page doesn't exist. Based on user feedback,
    // we'll treat this specific error case as 'available'.
    console.warn(`Pessimistic proxy check for ${url} resulted in a fetch error, assuming available. Error:`, error);
    return true; // Assume available
  }
};


async function checkMinecraft(username: string): Promise<boolean> {
  // Use the official Mojang API, which is more reliable than third-party wrappers.
  // It must be proxied because it does not have CORS headers.
  const targetUrl = `https://api.mojang.com/users/profiles/minecraft/${username}`;
  const proxyUrl = `${PROXY_URL}${encodeURIComponent(targetUrl)}`;

  try {
    const response = await fetch(proxyUrl);
    
    // The official Mojang API returns a 200 OK status if the username is taken.
    if (response.status === 200) {
      return false; // Taken
    }
    
    // The API returns 204 No Content for available names. Any other error or
    // non-200 response is treated as available to avoid false positives.
    return true; // Assume available

  } catch (error) {
    // If the fetch itself fails (e.g., network error), also assume available.
    console.warn(`Minecraft check for ${username} failed, assuming available. Error:`, error);
    return true; // Assume available
  }
}

async function checkRoblox(username: string): Promise<boolean> {
  const targetUrl = 'https://users.roblox.com/v1/usernames/users';
  const proxyUrl = `${PROXY_URL}${encodeURIComponent(targetUrl)}`;
  try {
    const res = await fetch(proxyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        usernames: [username],
        excludeBannedUsers: true
      })
    });

    if (!res.ok) {
      console.warn(`Roblox check for ${username} failed with proxy status ${res.status}, assuming available.`);
      return true;
    }

    const data = await res.json();
    return data.data.length === 0;

  } catch (error) {
    console.error(`Error checking Roblox availability for ${username}, assuming available:`, error);
    return true;
  }
}

async function checkXbox(username: string): Promise<boolean> {
  const targetUrl = `https://playerdb.co/api/player/xbox/${username}`;
  const proxyUrl = `${PROXY_URL}${encodeURIComponent(targetUrl)}`;

  try {
    const response = await fetch(proxyUrl);

    // Only a successful response can indicate a name is 'taken'.
    if (response.ok) {
      const data = await response.json();
      
      // Check for explicit signals that the username is taken.
      if (data?.code === 'player.found' || (data?.success === true && data?.data?.player)) {
        return false; // Username is definitely taken.
      }
    }
    
    // For any other case (e.g., 404 Not Found, 500 server error, network error,
    // or a success response that doesn't indicate a taken name), we assume it's available.
    return true; // Assume available

  } catch (error) {
    // Catch any network errors from fetch() itself and assume available.
    console.warn(`Xbox check for ${username} failed, assuming available. Error:`, error);
    return true; // Assume available
  }
}

async function checkTwitch(username: string): Promise<boolean> {
  const targetUrl = 'https://gql.twitch.tv/gql';
  const proxyUrl = `${PROXY_URL}${encodeURIComponent(targetUrl)}`;
  // This is a publicly known, non-sensitive client ID for Twitch's GQL API.
  const clientId = 'kimne78kx3ncx6brgo4mv6wki5h1ko';

  try {
    const response = await fetch(proxyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8',
        'Client-ID': clientId,
      },
      body: JSON.stringify({
        query: `query { user(login: "${username}") { id } }`,
      }),
    });

    if (!response.ok) {
      console.warn(`Twitch GQL check for ${username} failed with status ${response.status}, assuming available.`);
      return true;
    }

    const data = await response.json();
    
    // If data.data.user is not null, the user exists (taken).
    if (data?.data?.user) {
      return false; 
    }

    return true; // Otherwise, it's available.

  } catch (error) {
    console.error(`Error during Twitch GQL check for ${username}, assuming available:`, error);
    return true; // Assume available on any network error.
  }
}

async function checkFacebook(username: string): Promise<boolean> {
  // This function automates the manual process of visiting facebook.com/{username}.
  // We use a pessimistic check: unless we get a clear "Not Found" signal (404),
  // we assume the username is taken. This handles cases where Facebook might use
  // redirects or show generic pages for existing profiles, making it more reliable
  // to assume "taken" in ambiguous situations.
  return checkWithProxyPessimistic(`https://www.facebook.com/${username}`);
}


/**
 * Checks if a username is available on a given platform.
 * @param username The username to check.
 * @param platform The platform to check on.
 * @returns A promise that resolves to `true` if the name is available, `false` otherwise.
 * @throws An error if the username format is invalid for the platform.
 */
export const checkAvailability = async (username: string, platform: Platform): Promise<boolean> => {
  if (!username) {
    throw new Error("Username cannot be empty");
  }
  
  const constraints = platformConstraints[platform];
  if (!constraints) {
      throw new Error(`No platform constraints defined for ${platform}`);
  }

  // Centralized Validation
  if (username.length < constraints.min || username.length > constraints.max || !constraints.regex.test(username)) {
      throw new Error(`Invalid format for ${platform}`);
  }

  // Special validation cases not easily covered by regex
  if (platform === 'Xbox' && (username.startsWith(' ') || username.endsWith(' '))) {
      throw new Error(`Invalid format for Xbox: cannot start or end with a space.`);
  }
  if (platform === 'Roblox' && (username.match(/_/g) || []).length > 1) {
      throw new Error(`Invalid format for Roblox: cannot contain more than one underscore.`);
  }

  // Availability Check Logic
  switch (platform) {
    // Platforms with dedicated API checks
    case 'Minecraft':
      return checkMinecraft(username);
    case 'Roblox': 
      return checkRoblox(username);
    case 'Xbox':
      return checkXbox(username);
    case 'Twitch':
      return checkTwitch(username);

    // Platforms checked via proxying a URL
    case 'Instagram':
      return checkWithProxy(`https://www.instagram.com/${username}/`);
    case 'TikTok':
      return checkWithProxy(`https://www.tiktok.com/@${username}`);
    case 'YouTube':
      return checkWithProxy(`https://www.youtube.com/@${username}`);
    case 'Twitter':
      return checkWithProxy(`https://x.com/${username}`);
    case 'Reddit':
      // Use the .json endpoint for a more reliable API-like check
      return checkWithProxy(`https://www.reddit.com/user/${username}/about.json`);
    case 'Snapchat':
      return checkWithProxy(`https://www.snapchat.com/add/${username}`);
    case 'GitHub':
      return checkWithProxy(`https://github.com/${username}`);
    case 'Pinterest':
      return checkWithProxy(`https://www.pinterest.com/${username}/`);
    case 'Spotify':
      return checkWithProxy(`https://open.spotify.com/user/${username}`);
    case 'Tinder':
      return checkWithProxy(`https://tinder.com/@${username}`);
    case 'Chess.com':
      return checkWithProxy(`https://www.chess.com/member/${username}`);
      
    default:
        // This will catch any unhandled platforms during development, ensuring the switch is exhaustive.
        const _exhaustiveCheck: never = platform;
        console.warn(`No checker defined for platform: ${_exhaustiveCheck}`);
        // Default to optimistic behavior
        return Promise.resolve(true);
  }
};