// The old Hugo site published its feed at /index.xml. Serve the same feed there so existing subscribers keep working.
export const trailingSlash = 'never';
export const prerender = true;
export { GET } from '../blogs/index.xml/+server';
