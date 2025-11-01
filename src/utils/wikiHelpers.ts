export function parseFrontmatter(raw: string) {
  const result: any = { frontmatter: {}, body: raw };
  if (!raw) return result;
  const delim = '---';
  if (raw.startsWith(delim)) {
    // find closing delimiter
    const parts = raw.split(/\r?\n/);
    // find index of second '---'
    let endIndex = -1;
    for (let i = 1; i < parts.length; i++) {
      if (parts[i].trim() === '---') { endIndex = i; break; }
    }
    if (endIndex > 0) {
      const fmLines = parts.slice(1, endIndex);
      const bodyLines = parts.slice(endIndex + 1);
      const fm: Record<string, any> = {};
      for (const line of fmLines) {
        const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
        if (m) {
          const key = m[1].trim();
          let val: any = m[2].trim();
          // strip surrounding quotes
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          // handle boolean values
          if (val === 'true') val = true;
          else if (val === 'false') val = false;
          // handle arrays (comma-separated or YAML array syntax)
          else if (val.startsWith('[') && val.endsWith(']')) {
            try {
              val = JSON.parse(val);
            } catch {
              // If JSON parse fails, treat as comma-separated
              val = val.slice(1, -1).split(',').map((v: string) => v.trim().replace(/^["']|["']$/g, ''));
            }
          }
          // handle comma-separated lists
          else if (val.includes(',') && key.toLowerCase() === 'tags') {
            val = val.split(',').map((v: string) => v.trim().replace(/^["']|["']$/g, ''));
          }
          // cast numbers (but not if it's a string that looks like a number)
          else if (!isNaN(Number(val)) && val !== '' && !isNaN(parseFloat(val)) && isFinite(Number(val))) {
            val = Number(val);
          }
          fm[key] = val;
        }
      }
      result.frontmatter = fm;
      result.body = bodyLines.join('\n');
    }
  }
  return result;
}
