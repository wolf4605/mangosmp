/**
 * News Feed Configuration
 * 
 * This file contains news feed items that scroll under the navigation bar.
 * Each item can have a tag to change its styling (promotion, important, announcement, etc.)
 * 
 * @file src/config/news_feed.ts
 * @author Mango SMP Team
 * @version 1.0.0
 */

export type NewsFeedTag = 'default' | 'promotion' | 'important' | 'announcement' | 'event' | 'update';

export interface NewsFeedItem {
  id: string;
  message: string;
  tag: NewsFeedTag;
  link?: string; // Optional link for the message
  active: boolean; // Whether this item should be displayed
}

export const newsFeedItems: NewsFeedItem[] = [
  {
    id: '1',
    message: 'Welcome to Mango SMP! Join our community and start your adventure today.',
    tag: 'default',
    active: true,
  },
  {
    id: '2',
    message: '🎉 Special Promotion: 50% off all donation ranks this week!',
    tag: 'promotion',
    link: '/donation-ranks',
    active: true,
  },
  {
    id: '3',
    message: '⚠️ Important: Server maintenance scheduled for this weekend. Check Discord for updates.',
    tag: 'important',
    link: 'https://discord.gg/mangosmp',
    active: true,
  },
  {
    id: '4',
    message: '📢 New Feature: Daily quests are now live! Complete them daily for rewards.',
    tag: 'announcement',
    link: '/wiki/daily-rewards',
    active: true,
  },
  {
    id: '5',
    message: '🏆 Event: Weekend Build Competition - Sign up now!',
    tag: 'event',
    link: 'https://discord.gg/mangosmp',
    active: true,
  },
  {
    id: '6',
    message: '✨ Update: New plugin features added! Check the wiki for details.',
    tag: 'update',
    link: '/wiki',
    active: true,
  },
];

