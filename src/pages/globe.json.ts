// Geometry for the homepage globe, built once at build time.
import { buildGlobe } from '../lib/globe-data';

export const prerender = true;

export function GET() {
  return new Response(JSON.stringify(buildGlobe()), {
    headers: { 'Content-Type': 'application/json' },
  });
}
