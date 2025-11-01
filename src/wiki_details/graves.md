---
title: Graves System
weight: 63
category: gameplay
tags: graves, death, items, protection
description: Learn how the graves system protects your items on death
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

# Graves System

## Overview
When you die on MangoSMP, your items are safely stored in a grave until you can retrieve them.

## How Graves Work
1. Upon death, a grave is created at your death location
2. Items and XP are stored in the grave
3. Only you can access your grave by default
4. Graves last for 24 hours before disappearing

## Finding Your Grave
- Death coordinates are shown in chat
- Use <span class="wiki-inline-code">/graves</span> to list your active graves
- Use <span class="wiki-inline-code">/graves locate</span> to get directions
- Graves emit particles for visibility

## Retrieving Items
1. Right-click the grave
2. All items automatically return to inventory
3. XP is restored upon collection
4. Grave disappears after collection

## Grave Protection
- Protected from explosions
- Can't be broken by other players
- Safe in unprotected areas
- Works across all worlds

## Sharing Access
- <span class="wiki-inline-code">/graves trust [player]</span> - Allow another player to access your grave
- <span class="wiki-inline-code">/graves untrust [player]</span> - Remove access
- <span class="wiki-inline-code">/graves trustlist</span> - View trusted players

## Important Notes
- Graves float if created above void
- Water/lava don't destroy graves
- Items stay even if chunk unloads
- Multiple graves supported

## Commands
- <span class="wiki-inline-code">/graves</span> - List active graves
- <span class="wiki-inline-code">/graves locate</span> - Point to nearest grave
- <span class="wiki-inline-code">/graves cleanup</span> - Delete empty graves
- <span class="wiki-inline-code">/graves settings</span> - Configure grave options
