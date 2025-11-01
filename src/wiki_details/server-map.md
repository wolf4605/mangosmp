---
title: Server Map Guide
weight: 62
category: gameplay
tags: map, dynmap, webmap, navigation
description: Access the live web map to view player locations and landmarks
---

<style>
.wiki-inline-code {
    background: rgba(110, 118, 129, 0.4);
    color: #e6edf3;
    padding: 0.2em 0.5em;
    margin: 0 0.15em 0 0;
    border-radius: 3px;
    font-size: 85%;
    font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', monospace;
    font-weight: normal;
    display: inline-block;
    vertical-align: baseline;
    line-height: 1.5;
    box-sizing: border-box;
    white-space: nowrap;
    word-break: keep-all;
}

.wiki-code-block {
    background: #161b22;
    color: #e6edf3;
    padding: 16px;
    margin: 1em 0;
    border-radius: 6px;
    overflow-x: auto;
    overflow-y: hidden;
    font-size: 85%;
    line-height: 1.45;
    border: 1px solid rgba(255, 255, 255, 0.1);
    white-space: pre;
    word-wrap: normal;
    display: block;
    position: relative;
    font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', monospace;
}
</style>

# Server Map Guide

## Overview
Our live web map shows player locations and important landmarks across all worlds.

## Accessing the Map
- Web Address: <span class="wiki-inline-code">map.mangosmp.org</span>
- In-game command: <span class="wiki-inline-code">/map</span>
- Updates every 30 seconds

## Features
### Player Tracking
- Live player positions
- Player health and armor
- Current world/dimension
- Online/offline status

### Landmarks
- Named locations
- Player homes
- Server warps
- Shop locations
- Special events

### World Features
- Biome information
- Height maps
- Underground features
- Custom markers

## Controls
- **Left Click + Drag**: Pan around
- **Mouse Wheel**: Zoom in/out
- **Right Click**: Show coordinates
- **Search Bar**: Find locations/players

## Custom Markers
Players can add their own markers:
1. <span class="wiki-inline-code">/marker add [name]</span> - Add marker at current position
2. <span class="wiki-inline-code">/marker remove [name]</span> - Remove your marker
3. <span class="wiki-inline-code">/marker list</span> - Show your markers
4. <span class="wiki-inline-code">/marker share [player] [name]</span> - Share marker with another player

## Privacy Options
- <span class="wiki-inline-code">/dynmap hide</span> - Hide from map
- <span class="wiki-inline-code">/dynmap show</span> - Show on map
- Automatically hidden in certain areas

## Additional Features
- Time of day indicator
- Weather display
- Server performance metrics
- Chat integration
