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
- Use `/graves` to list your active graves
- Use `/graves locate` to get directions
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
- `/graves trust [player]` - Allow another player to access your grave
- `/graves untrust [player]` - Remove access
- `/graves trustlist` - View trusted players

## Important Notes
- Graves float if created above void
- Water/lava don't destroy graves
- Items stay even if chunk unloads
- Multiple graves supported

## Commands
- `/graves` - List active graves
- `/graves locate` - Point to nearest grave
- `/graves cleanup` - Delete empty graves
- `/graves settings` - Configure grave options