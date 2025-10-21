/**
 * Main JavaScript for Mango SMP Landing Page (public copy)
 * This file is copied from src/scripts/main.js so it is available
 * in production static builds (served from /scripts/main.js).
 */

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    const button = document.activeElement;
    if (button && button.classList.contains('copy-btn')) {
      const originalText = button.textContent;
      button.textContent = '\u2713';
      button.style.backgroundColor = '#4CAF50';

      setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy text: ', err);
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  });
}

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

function updateHeaderOffsetVar() {
  const header = document.querySelector('.header');
  const root = document.documentElement;
  if (!header || !root) return;
  const offset = Math.ceil(header.getBoundingClientRect().height + 16);
  root.style.setProperty('--header-offset', offset + 'px');
}

window.addEventListener('DOMContentLoaded', updateHeaderOffsetVar);
window.addEventListener('resize', () => {
  clearTimeout(window.__hdrRaf);
  window.__hdrRaf = setTimeout(updateHeaderOffsetVar, 100);
});
window.addEventListener('load', updateHeaderOffsetVar);
window.addEventListener('orientationchange', () => setTimeout(updateHeaderOffsetVar, 100));

async function loadServerStatus() {
  const serverIP = window.serverConfig?.serverIP || 'mangosmp.org';
  const javaPort = window.serverConfig?.javaPort || 25565;
  const bedrockPort = window.serverConfig?.bedrockPort || 19132;
  const apis = [
    { name: 'MCStatus-Java', url: `https://api.mcstatus.io/v2/status/java/${serverIP}:${javaPort}`, timeout: 8000, kind: 'java' },
    { name: 'MCSrvStat-Java', url: `https://api.mcsrvstat.us/2/${serverIP}:${javaPort}`, timeout: 8000, kind: 'java' },
    { name: 'MCAPI.us-Java', url: `https://mcapi.us/server/status?ip=${serverIP}&port=${javaPort}`, timeout: 8000, kind: 'java' },
    { name: 'MCStatus-Bedrock', url: `https://api.mcstatus.io/v2/status/bedrock/${serverIP}:${bedrockPort}`, timeout: 8000, kind: 'bedrock' },
    { name: 'MCSrvStat-Bedrock', url: `https://api.mcsrvstat.us/bedrock/2/${serverIP}:${bedrockPort}`, timeout: 8000, kind: 'bedrock' }
  ];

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
  console.error('All server status APIs failed');
  showErrorState();
}

function parseAPIResponse(data, apiName) {
  try {
    let status = null;
    switch (apiName) {
      case 'MCAPI.us-Java':
        if (data.online) {
          status = { online: true, players: { online: data.players?.now || 0, max: data.players?.max || 50 }, version: data.server?.name || '1.21.8', latency: data.duration ? Math.round(data.duration) : undefined };
        }
        break;
      case 'MCSrvStat-Java':
        if (data.online) {
          status = { online: true, players: { online: data.players?.online || 0, max: data.players?.max || 50 }, version: data.version || '1.21.8', latency: data.debug?.ping ? Math.round(data.debug.ping) : undefined };
        }
        break;
      case 'MCStatus-Java':
        if (data.online) {
          status = { online: true, players: { online: data.players?.online || 0, max: data.players?.max || 50 }, version: data.version?.name || '1.21.8', latency: data.round_trip_latency ? Math.round(data.round_trip_latency) : undefined };
        }
        break;
      case 'MCStatus-Bedrock':
        if (data.online) {
          status = { online: true, players: { online: data.players?.online || 0, max: data.players?.max || 50 }, version: data.version?.name || data.version?.brand || 'Bedrock', latency: data.round_trip_latency ? Math.round(data.round_trip_latency) : undefined };
        }
        break;
      case 'MCSrvStat-Bedrock':
        if (data.online) {
          status = { online: true, players: { online: data.players?.online || 0, max: data.players?.max || 50 }, version: data.version || 'Bedrock', latency: data.debug?.ping ? Math.round(data.debug.ping) : undefined };
        }
        break;
    }
    return status;
  } catch (error) {
    console.error(`Error parsing ${apiName} response:`, error);
    return null;
  }
}

function updateServerStatusDisplay(status) {
  const statusIndicator = document.querySelector('.status-indicator');
  const statusText = document.querySelector('.status-text');
  const statusUpdated = document.querySelector('.status-updated');
  if (status.online) {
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
    updateServerDetails(status);
  } else {
    if (statusIndicator) {
      statusIndicator.className = 'status-indicator status-offline';
    }
    if (statusText) {
      statusText.textContent = 'Server offline';
    }
  }
  if (statusUpdated) {
    statusUpdated.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
  }
}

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

function updateServerDetails(status) {
  const versionElement = document.getElementById('server-version');
  if (versionElement && status.version) {
    versionElement.textContent = status.version;
  }
  const maxPlayersElement = document.getElementById('max-players');
  if (maxPlayersElement && status.players) {
    maxPlayersElement.textContent = status.players.max;
  }
  const currentPlayersElement = document.getElementById('current-players');
  if (currentPlayersElement && status.players) {
    currentPlayersElement.textContent = status.players.online;
  }
  const footerVersionElement = document.getElementById('footer-version');
  if (footerVersionElement && status.version) {
    footerVersionElement.textContent = status.version;
  }
  const footerMaxPlayersElement = document.getElementById('footer-max-players');
  if (footerMaxPlayersElement && status.players) {
    footerMaxPlayersElement.textContent = status.players.max;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  loadServerStatus();
});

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

window.copyTextWithTooltip = copyTextWithTooltip;
window.copyToClipboard = window.copyToClipboard || copyToClipboard;
