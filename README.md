# WS React - First App

A React learning project exploring component styling and CSS-to-JavaScript transformations.

## Useful Resources

### CSS to JavaScript Transformation
**Tool:** [transform.tools/css-to-js](https://transform.tools/css-to-js)

This tool helps convert CSS code into JavaScript/React style objects. It's particularly useful when:
- Converting CSS stylesheets into inline React styles
- Creating reusable style objects in JavaScript
- Transforming CSS properties into camelCase format (e.g., `background-color` → `backgroundColor`)
- Generating TypeScript-compatible style objects with proper type annotations

**Example use case:**
Convert CSS selectors and properties into the format used in `03-first-app/app/page.tsx`:
```css
.innerDiv {
  background-color: lightgreen;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}
```

Becomes:
```typescript
const styles = {
  innerDivStyle: {
    backgroundColor: 'lightgreen',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
  }
}
```

## Project Structure

- `03-first-app/` - First React application example
  - `app/page.tsx` - Main page component with styled elements
  - `Custom.css` - External CSS file for component styling

## Getting Started

This project demonstrates React styling patterns and best practices for working with inline styles.
