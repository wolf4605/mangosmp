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
 * Fetch real Minecraft Java Edition server status with multiple API fallbacks
 * Tries multiple APIs for better accuracy and reliability
 */
async function loadServerStatus() {
  const serverIP = window.serverConfig?.serverIP || 'mangosmp.org';
  const serverPort = window.serverConfig?.serverPort || 25565;
  
  // List of APIs to try in order
  const apis = [
    {
      name: 'MCAPI.us',
      url: `https://mcapi.us/server/status?ip=${serverIP}&port=${serverPort}`,
      timeout: 8000
    },
    {
      name: 'MCSrvStat',
      url: `https://api.mcsrvstat.us/2/${serverIP}:${serverPort}`,
      timeout: 8000
    },
    {
      name: 'MCStatus',
      url: `https://api.mcstatus.io/v2/status/java/${serverIP}:${serverPort}`,
      timeout: 8000
    }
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
      case 'MCAPI.us':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.now || 0,
              max: data.players?.max || 50
            },
            version: data.server?.name || '1.20.4',
            latency: data.duration ? Math.round(data.duration) : undefined
          };
        }
        break;
        
      case 'MCSrvStat':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 50
            },
            version: data.version || '1.20.4',
            latency: data.debug?.ping ? Math.round(data.debug.ping) : undefined
          };
        }
        break;
        
      case 'MCStatus':
        if (data.online) {
          status = {
            online: true,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 50
            },
            version: data.version?.name || '1.20.4',
            latency: data.round_trip_latency ? Math.round(data.round_trip_latency) : undefined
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
