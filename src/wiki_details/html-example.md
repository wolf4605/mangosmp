---
title: HTML/CSS/JS Example
weight: 999
hidden: true
---

# HTML, CSS, and JavaScript in Markdown

This page demonstrates how you can use HTML, CSS, and JavaScript directly in your markdown files.

## HTML Support

You can use any HTML tags directly in your markdown:

<div style="background: rgba(255, 107, 53, 0.1); padding: 1rem; border-radius: 8px; border-left: 4px solid var(--primary-color); margin: 1rem 0;">
    <strong>This is an HTML div with inline styles!</strong>
</div>

You can also use tables:

<table style="width: 100%; border-collapse: collapse;">
    <tr>
        <th style="padding: 0.5rem; background: rgba(255, 107, 53, 0.2);">Feature</th>
        <th style="padding: 0.5rem; background: rgba(255, 107, 53, 0.2);">Status</th>
    </tr>
    <tr>
        <td style="padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1);">HTML</td>
        <td style="padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1);">✅ Enabled</td>
    </tr>
    <tr>
        <td style="padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1);">CSS</td>
        <td style="padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1);">✅ Enabled</td>
    </tr>
    <tr>
        <td style="padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1);">JavaScript</td>
        <td style="padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1);">✅ Enabled</td>
    </tr>
</table>

## CSS Support

You can use `<style>` tags to add custom CSS:

<style>
.custom-box {
    background: linear-gradient(135deg, rgba(255, 107, 53, 0.2), rgba(255, 107, 53, 0.05));
    padding: 1.5rem;
    border-radius: 12px;
    margin: 1.5rem 0;
    border: 2px solid rgba(255, 107, 53, 0.3);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.15);
}

.custom-button {
    background: var(--primary-color);
    color: white;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    margin: 0.5rem;
}

.custom-button:hover {
    background: #ff8c5f;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.4);
}
</style>

<div class="custom-box">
    <h3>Styled Box</h3>
    <p>This box uses custom CSS classes defined in a &lt;style&gt; tag above.</p>
    <button class="custom-button" onclick="alert('Hello from inline JavaScript!')">Click Me!</button>
</div>

## JavaScript Support

You can use `<script>` tags to add JavaScript functionality:

<script>
document.addEventListener('DOMContentLoaded', function() {
    const counterElement = document.getElementById('click-counter');
    let count = 0;
    
    if (counterElement) {
        const button = counterElement.querySelector('button');
        if (button) {
            button.addEventListener('click', function() {
                count++;
                counterElement.querySelector('span').textContent = count;
            });
        }
    }
});
</script>

<div id="click-counter" style="background: rgba(255, 107, 53, 0.1); padding: 1rem; border-radius: 8px; text-align: center; margin: 1rem 0;">
    <p>Button clicks: <strong><span>0</span></strong></p>
    <button style="background: var(--primary-color); color: white; padding: 0.5rem 1rem; border: none; border-radius: 6px; cursor: pointer;">Click to Count</button>
</div>

## Combining Everything

You can combine HTML, CSS, and JavaScript for interactive elements:

<style>
.interactive-card {
    position: relative;
    background: rgba(255, 255, 255, 0.05);
    padding: 1.5rem;
    border-radius: 12px;
    margin: 1.5rem 0;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: transform 0.3s ease;
}

.interactive-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
</style>

<div class="interactive-card">
    <h3>Interactive Element</h3>
    <p>Hover over this card to see CSS transitions in action!</p>
</div>

## Notes

- HTML tags work directly in markdown
- `<style>` tags will apply CSS styles to the page
- `<script>` tags will execute JavaScript when the page loads
- You can use inline styles with the `style` attribute
- All standard HTML elements are supported

