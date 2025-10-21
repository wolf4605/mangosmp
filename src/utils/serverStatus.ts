/**
 * Server Status Utility for Mango SMP
 * 
 * This utility handles fetching live server status from the Minecraft server
 * and provides fallback mechanisms when the server is offline or unreachable.
 * 
 * @file src/utils/serverStatus.ts
 * @author Mango SMP Team
 * @version 1.0.0
 */

import { serverConfig, type ServerStatus } from '../config/server';

/**
 * Fetches real server status from Minecraft server using MCAPI.us
 * Fetches once when page loads, no dynamic updates
 * 
 * @returns Promise<ServerStatus> - Current server status information
 */
export async function fetchServerStatus(): Promise<ServerStatus> {
  try {
  // Use MCAPI.us to fetch real Minecraft Java Edition server status
  // Ensure we use the Java edition port (javaPort) rather than the generic/serverPort
  const apiUrl = `https://mcapi.us/server/status?ip=${serverConfig.serverIP}&port=${serverConfig.javaPort}`;
    
    console.log(`Fetching Minecraft Java Edition server status from: ${apiUrl}`);
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'MangoSMP-Website/1.0'
      },
      // Add timeout to prevent hanging requests
      signal: AbortSignal.timeout(10000) // 10 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Server status API response:', data);
    
    // Transform API response to our ServerStatus interface
    if (data.online) {
      return {
        online: true,
        players: {
          online: data.players.now || 0,
          max: data.players.max || serverConfig.maxPlayers
        },
        version: data.server.name || serverConfig.version,
        motd: data.motd || `${serverConfig.name} - Welcome!`,
        latency: data.duration || undefined,
        lastUpdated: new Date()
      };
    } else {
      // Server is offline
      return {
        online: false,
        players: {
          online: 0,
          max: serverConfig.maxPlayers
        },
        version: serverConfig.version,
        motd: `${serverConfig.name} - Currently Offline`,
        latency: undefined,
        lastUpdated: new Date()
      };
    }
    
  } catch (error) {
    console.error('Error fetching server status from API:', error);
    
    // Return fallback status if API fails
    return {
      online: false,
      players: {
        online: 0,
        max: serverConfig.maxPlayers
      },
      version: serverConfig.version,
      motd: `${serverConfig.name} - Status Unavailable`,
      latency: undefined,
      lastUpdated: new Date()
    };
  }
}

/**
 * Attempts to fetch server status from the configured API endpoint
 * 
 * @returns Promise<ServerStatus | null> - Server status or null if failed
 */
async function fetchFromAPI(): Promise<ServerStatus | null> {
  try {
    const apiUrl = `https://mcapi.us/server/status?ip=${serverConfig.serverIP}&port=${serverConfig.javaPort}`;
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'MangoSMP-Website/1.0'
      },
      // Add timeout to prevent hanging requests
      signal: AbortSignal.timeout(5000)
    });
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Transform API response to our ServerStatus interface
    return {
      online: data.online || false,
      players: {
        online: data.players?.online || 0,
        max: data.players?.max || serverConfig.maxPlayers
      },
      version: data.version || serverConfig.version,
      motd: data.motd || data.description || 'Mango SMP',
      latency: data.latency || undefined,
      lastUpdated: new Date()
    };
    
  } catch (error) {
    console.warn('API status fetch failed:', error);
    return null;
  }
}

/**
 * Attempts to query the Minecraft server directly
 * This is a fallback method when the API is unavailable
 * 
 * @returns Promise<ServerStatus | null> - Server status or null if failed
 */
async function queryServerDirectly(): Promise<ServerStatus | null> {
  try {
    // For direct server query, we would typically use a Minecraft server query library
    // Since we don't have one installed, we'll simulate a basic check
    // In a real implementation, you might use libraries like 'minecraft-server-util'
    
    const startTime = Date.now();
    
    // Simulate server query (replace with actual implementation)
    const mockResponse = await simulateServerQuery();
    
    if (mockResponse) {
      return {
        online: true,
        players: {
          online: mockResponse.players || 0,
          max: serverConfig.maxPlayers
        },
        version: serverConfig.version,
        motd: 'Mango SMP - Welcome!',
        latency: Date.now() - startTime,
        lastUpdated: new Date()
      };
    }
    
    return null;
    
  } catch (error) {
    console.warn('Direct server query failed:', error);
    return null;
  }
}

/**
 * Simulates a server query for demonstration purposes
 * In a real implementation, this would be replaced with actual server query logic
 * 
 * @returns Promise<any> - Mock server response
 */
async function simulateServerQuery(): Promise<any> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate random online player count (for demo purposes)
  const randomPlayers = Math.floor(Math.random() * (serverConfig.maxPlayers * 0.8)) + 1;
  
  // Simulate 80% chance of server being online
  if (Math.random() > 0.2) {
    return {
      players: randomPlayers,
      online: true
    };
  }
  
  return null;
}

/**
 * Gets cached server status with automatic refresh
 * This function can be used on the client side to get status with caching
 * 
 * @returns Promise<ServerStatus> - Cached or fresh server status
 */
export async function getCachedServerStatus(): Promise<ServerStatus> {
  // Check if we have cached status in localStorage
  if (typeof window !== 'undefined') {
    const cached = localStorage.getItem('mango-smp-status');
    const cacheTime = localStorage.getItem('mango-smp-status-time');
    
    if (cached && cacheTime) {
      const cacheAge = Date.now() - parseInt(cacheTime);
      const maxCacheAge = serverConfig.statusUpdateInterval;
      
      // Return cached data if it's still fresh
      if (cacheAge < maxCacheAge) {
        return JSON.parse(cached);
      }
    }
  }
  
  // Fetch fresh status
  const status = await fetchServerStatus();
  
  // Cache the result
  if (typeof window !== 'undefined') {
    localStorage.setItem('mango-smp-status', JSON.stringify(status));
    localStorage.setItem('mango-smp-status-time', Date.now().toString());
  }
  
  return status;
}

/**
 * Formats player count for display
 * 
 * @param online - Number of online players
 * @param max - Maximum number of players
 * @returns string - Formatted player count
 */
export function formatPlayerCount(online: number, max: number): string {
  return `${online}/${max}`;
}

/**
 * Gets status indicator class based on server status
 * 
 * @param status - Server status object
 * @returns string - CSS class for status indicator
 */
export function getStatusIndicatorClass(status: ServerStatus): string {
  if (status.online) {
    if (status.players.online >= status.players.max * 0.9) {
      return 'status-full'; // Server nearly full
    } else if (status.players.online >= status.players.max * 0.7) {
      return 'status-busy'; // Server busy
    } else {
      return 'status-online'; // Server online with space
    }
  }
  return 'status-offline'; // Server offline
}

/**
 * Gets status text based on server status
 * 
 * @param status - Server status object
 * @returns string - Human-readable status text
 */
export function getStatusText(status: ServerStatus): string {
  if (status.online) {
    return `${formatPlayerCount(status.players.online, status.players.max)} players online`;
  }
  return 'Server offline';
}
