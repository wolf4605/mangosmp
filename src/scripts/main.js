/**
 * Main JavaScript for Mango SMP Landing Page
 * 
 * This file contains all the interactive functionality including
 * server status fetching, navigation, and copy-to-clipboard features.
 * 
 * @file src/scripts/main.js
 * @author Mango SMP Team
 * @version 1.0.0
 */

/**
 * Copy text to clipboard functionality
 * @param {string} text - The text to copy to clipboard
 */
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    // Show success feedback
    const button = document.activeElement;
    if (button && button.classList.contains('copy-btn')) {
      const originalText = button.textContent;
      button.textContent = '✓';
      button.style.backgroundColor = '#4CAF50';

      setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy text: ', err);
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  });
}

/**
 * Mobile navigation toggle functionality
 */
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }
});

/**
 * Add scroll effect to navigation header
 */
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (header) {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});

/**
 * Dynamically set CSS header offset so content clears the fixed top bar at all sizes
 */
function updateHeaderOffsetVar() {
  const header = document.querySelector('.header');
  const root = document.documentElement;
  if (!header || !root) return;
  // Add a small extra margin to account for shadows and safe-area
  const offset = Math.ceil(header.getBoundingClientRect().height + 16);
  root.style.setProperty('--header-offset', offset + 'px');
}

window.addEventListener('DOMContentLoaded', updateHeaderOffsetVar);
window.addEventListener('resize', () => {
  // debounce resize for performance
  clearTimeout(window.__hdrRaf);
  window.__hdrRaf = setTimeout(updateHeaderOffsetVar, 100);
});
// recalc after fonts and images are loaded and on orientation change
window.addEventListener('load', updateHeaderOffsetVar);
window.addEventListener('orientationchange', () => setTimeout(updateHeaderOffsetVar, 100));

/**
 * Fetch real Minecraft Java Edition server status with multiple API fallbacks
 * Tries multiple APIs for better accuracy and reliability
 */
async function loadServerStatus() {
  const serverIP = window.serverConfig?.serverIP || 'mangosmp.org';
  const javaPort = window.serverConfig?.javaPort || 25565;
  const bedrockPort = window.serverConfig?.bedrockPort || 19132;
  
  // Prefer Java APIs (more consistent), then fall back to Bedrock-compatible endpoints
  const apis = [
    // Java endpoints
    { name: 'MCStatus-Java', url: `https://api.mcstatus.io/v2/status/java/${serverIP}:${javaPort}`, timeout: 8000, kind: 'java' },
    { name: 'MCSrvStat-Java', url: `https://api.mcsrvstat.us/2/${serverIP}:${javaPort}`, timeout: 8000, kind: 'java' },
    { name: 'MCAPI.us-Java', url: `https://mcapi.us/server/status?ip=${serverIP}&port=${javaPort}`, timeout: 8000, kind: 'java' },
    // Bedrock endpoints (formats differ)
    { name: 'MCStatus-Bedrock', url: `https://api.mcstatus.io/v2/status/bedrock/${serverIP}:${bedrockPort}`, timeout: 8000, kind: 'bedrock' },
    { name: 'MCSrvStat-Bedrock', url: `https://api.mcsrvstat.us/bedrock/2/${serverIP}:${bedrockPort}`, timeout: 8000, kind: 'bedrock' }
  ];

  // Try each API until one succeeds
  for (const api of apis) {
    try {
      console.log(`Trying ${api.name} API...`);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), api.timeout);
      
      const response = await fetch(api.url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'MangoSMP-Website/1.0'
        },
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        console.warn(`${api.name} API responded with status: ${response.status}`);
        continue;
      }
      
      const data = await response.json();
      console.log(`${api.name} API response:`, data);
      
      // Parse the response based on API format
  const status = parseAPIResponse(data, api.name);
      if (status) {
        console.log(`Successfully got status from ${api.name}`);
        updateServerStatusDisplay(status);
        return;
      }
      
    } catch (error) {
      console.warn(`${api.name} API failed:`, error);
      continue;
    }
  }
  
  // If all APIs fail, show error state
  console.error('All server status APIs failed');
  showErrorState();
}

/**
 * Parse API response based on different API formats
 */
function parseAPIResponse(data, apiName) {
  try {
    let status = null;
    
    switch (apiName) {
      case 'MCAPI.us-Java':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.now || 0,
              max: data.players?.max || 50
            },
            version: data.server?.name || '1.21.8',
            latency: data.duration ? Math.round(data.duration) : undefined
          };
        }
        break;
        
      case 'MCSrvStat-Java':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 50
            },
            version: data.version || '1.21.8',
            latency: data.debug?.ping ? Math.round(data.debug.ping) : undefined
          };
        }
        break;
        
      case 'MCStatus-Java':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 50
            },
            version: data.version?.name || '1.21.8',
            latency: data.round_trip_latency ? Math.round(data.round_trip_latency) : undefined
          };
        }
        break;

      // Bedrock responses
      case 'MCStatus-Bedrock':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 50
            },
            version: data.version?.name || data.version?.brand || 'Bedrock',
            latency: data.round_trip_latency ? Math.round(data.round_trip_latency) : undefined
          };
        }
        break;

      case 'MCSrvStat-Bedrock':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 50
            },
            version: data.version || 'Bedrock',
            latency: data.debug?.ping ? Math.round(data.debug.ping) : undefined
          };
        }
        break;
    }
    
    return status;
  } catch (error) {
    console.error(`Error parsing ${apiName} response:`, error);
    return null;
  }
}

/**
 * Update the server status display with the fetched data
 */
function updateServerStatusDisplay(status) {
  const statusIndicator = document.querySelector('.status-indicator');
  const statusText = document.querySelector('.status-text');
  const statusUpdated = document.querySelector('.status-updated');
  
  if (status.online) {
    // Server is online
    if (statusIndicator) {
      statusIndicator.className = 'status-indicator';
      if (status.players.online >= status.players.max * 0.9) {
        statusIndicator.classList.add('status-full');
      } else if (status.players.online >= status.players.max * 0.7) {
        statusIndicator.classList.add('status-busy');
      } else {
        statusIndicator.classList.add('status-online');
      }
    }
    
    if (statusText) {
      statusText.textContent = `${status.players.online}/${status.players.max} players online`;
    }
    
    // Update server details section
    updateServerDetails(status);
    
  } else {
    // Server is offline
    if (statusIndicator) {
      statusIndicator.className = 'status-indicator status-offline';
    }
    
    if (statusText) {
      statusText.textContent = 'Server offline';
    }
  }
  
  // Update last updated time
  if (statusUpdated) {
    statusUpdated.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
  }
}

/**
 * Show error state when all APIs fail
 */
function showErrorState() {
  const statusIndicator = document.querySelector('.status-indicator');
  const statusText = document.querySelector('.status-text');
  
  if (statusIndicator) {
    statusIndicator.className = 'status-indicator status-offline';
  }
  
  if (statusText) {
    statusText.textContent = 'Status unavailable';
  }
}

/**
 * Update server details section with real data
 */
function updateServerDetails(status) {
  // Update version in server details section
  const versionElement = document.getElementById('server-version');
  if (versionElement && status.version) {
    versionElement.textContent = status.version;
  }
  
  // Update max players in server details section
  const maxPlayersElement = document.getElementById('max-players');
  if (maxPlayersElement && status.players) {
    maxPlayersElement.textContent = status.players.max;
  }
  
  // Update current players count in server details section
  const currentPlayersElement = document.getElementById('current-players');
  if (currentPlayersElement && status.players) {
    currentPlayersElement.textContent = status.players.online;
  }
  
  // Update footer version
  const footerVersionElement = document.getElementById('footer-version');
  if (footerVersionElement && status.version) {
    footerVersionElement.textContent = status.version;
  }
  
  // Update footer max players
  const footerMaxPlayersElement = document.getElementById('footer-max-players');
  if (footerMaxPlayersElement && status.players) {
    footerMaxPlayersElement.textContent = status.players.max;
  }
}

// Load server status when page loads
document.addEventListener('DOMContentLoaded', function() {
  loadServerStatus();
});

/**
 * Copy arbitrary text to clipboard and show a brief tooltip on the trigger element
 * @param {HTMLElement} el - The element that was clicked
 * @param {string} text - The text to copy
 */
function copyTextWithTooltip(el, text) {
  const doFallback = () => {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    } catch (e) {
      console.error('Copy fallback failed', e);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (el) {
        el.classList.add('copied');
        setTimeout(() => el.classList.remove('copied'), 1200);
      }
    }).catch(() => {
      doFallback();
      if (el) {
        el.classList.add('copied');
        setTimeout(() => el.classList.remove('copied'), 1200);
      }
    });
  } else {
    doFallback();
    if (el) {
      el.classList.add('copied');
      setTimeout(() => el.classList.remove('copied'), 1200);
    }
  }
}

// Expose helpers globally for inline handlers on both module and non-module pages
// (wiki pages load this as a module, so attach to window explicitly)
window.copyTextWithTooltip = copyTextWithTooltip;
window.copyToClipboard = window.copyToClipboard || copyToClipboard;
