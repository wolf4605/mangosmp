/**
 * Markdown Renderer using Astro's built-in remark/rehype
 * Uses the same markdown processing stack as Astro for better compatibility
 */

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';

// Generate slug from text for headings
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove special characters
        .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
        .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

// Create unified processor (similar to Astro's markdown processing)
let processor: ReturnType<typeof createProcessor> | null = null;

function createProcessor() {
    return unified()
        .use(remarkParse) // Parse markdown
        .use(remarkGfm) // GitHub Flavored Markdown support
        .use(remarkRehype, { allowDangerousHtml: true }) // Convert to HTML AST
        .use(rehypeRaw) // Allow raw HTML
        .use(rehypeStringify); // Stringify to HTML
}

function getProcessor() {
    if (!processor) {
        processor = createProcessor();
    }
    return processor;
}

/**
 * Render markdown content to HTML using Astro's built-in markdown processor
 * @param markdown - The markdown content to render
 * @returns Rendered HTML string
 */
export interface RenderResult {
    html: string;
    styles: string[];
    scripts: string[];
}

export async function renderMarkdown(markdown: string): Promise<RenderResult> {
    try {
        const proc = getProcessor();
        let html = await proc.process(markdown);
        let htmlString = String(html);

        // Extract style and script tags before processing
        const styles: string[] = [];
        const scripts: string[] = [];
        
        // Extract <style> tags
        htmlString = htmlString.replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (match, attrs, content) => {
            styles.push(content.trim());
            return ''; // Remove from body content
        });
        
        // Extract <script> tags
        htmlString = htmlString.replace(/<script([^>]*)>([\s\S]*?)<\/script>/gi, (match, attrs, content) => {
            scripts.push(content.trim());
            return ''; // Remove from body content
        });

        // Ensure code blocks are properly structured as single unified blocks
        // Fix any cases where code blocks might be split or malformed
        htmlString = htmlString.replace(/<pre><code([^>]*)>([\s\S]*?)<\/code><\/pre>/gs, (match, attrs, content) => {
            // Remove any nested pre/code tags that might have been created
            let cleanContent = content
                .replace(/<\/code>\s*<code[^>]*>/gi, '\n') // Replace code tag breaks with newlines
                .replace(/<\/pre>\s*<pre[^>]*>/gi, '\n') // Replace pre tag breaks with newlines
                .replace(/&nbsp;/g, ' ') // Replace non-breaking spaces with regular spaces
                .replace(/<br\s*\/?>/gi, '\n'); // Replace br tags with newlines
            
            // Preserve leading/trailing whitespace and newlines in code blocks
            // Don't trim() as that removes intentional whitespace in code
            
            // Ensure the content preserves all formatting
            const finalContent = cleanContent;
            
            // Return unified code block
            return `<pre><code${attrs}>${finalContent}</code></pre>`;
        });
        
        // Also handle code blocks that might be split across multiple pre tags
        htmlString = htmlString.replace(/<pre>([\s\S]*?)<\/pre>\s*<pre>([\s\S]*?)<\/pre>/g, (match, content1, content2) => {
            // Merge adjacent pre blocks into one
            return `<pre>${content1}${content2}</pre>`;
        });

        // Fix any standalone code tags that shouldn't be standalone
        htmlString = htmlString.replace(/<code([^>]*)><\/code>/gi, '');

        // Add IDs to headings if they don't have them
        // This matches the behavior of the previous marked implementation
        htmlString = htmlString.replace(/<h([1-6])([^>]*)>(.*?)<\/h\1>/gi, (match, level, attrs, content) => {
            // Check if heading already has an ID
            if (attrs && /id\s*=\s*["'][^"']*["']/i.test(attrs)) {
                return match;
            }
            
            // Generate ID from content (strip HTML tags first)
            const textContent = content.replace(/<[^>]+>/g, '').trim();
            if (!textContent) return match;
            
            const id = slugify(textContent);
            
            // Add ID attribute
            const cleanAttrs = attrs.trim();
            if (cleanAttrs) {
                return `<h${level}${cleanAttrs} id="${id}">${content}</h${level}>`;
            } else {
                return `<h${level} id="${id}">${content}</h${level}>`;
            }
        });
        
        return { html: htmlString, styles, scripts };
    } catch (error) {
        console.error('Error in renderMarkdown:', error);
        // Return a safe fallback
        return { 
            html: `<p>Error rendering markdown content.</p>`, 
            styles: [], 
            scripts: [] 
        };
    }
}

/**
 * Extract headings from markdown for TOC
 */
export function extractHeadings(markdown: string): Array<{ level: number; text: string; id: string }> {
    const headings: Array<{ level: number; text: string; id: string }> = [];
    const lines = markdown.split('\n');
    
    for (const line of lines) {
        const match = line.match(/^(#{1,6})\s+(.+)$/);
        if (match) {
            const level = match[1].length;
            const text = match[2].trim();
            const id = slugify(text);
            headings.push({ level, text, id });
        }
    }
    
    return headings;
}
