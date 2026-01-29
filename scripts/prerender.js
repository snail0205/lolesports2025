import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const srcDir = path.resolve(rootDir, 'src');

// Helper to extract IDs from source files
function extractIds(filePath, variableName) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    // Find the variable declaration start (handling optional type annotation)
    // Matches: export const name ... = [
    const startRegex = new RegExp(`export const ${variableName}[^=]*=\\s*\\[`);
    const startMatch = content.match(startRegex);
    if (!startMatch) {
      console.warn(`Could not find ${variableName} in ${filePath}`);
      return [];
    }

    const startIndex = startMatch.index + startMatch[0].length;
    let braceCount = 1;
    let endIndex = startIndex;
    
    // Find the matching closing bracket
    while (braceCount > 0 && endIndex < content.length) {
      if (content[endIndex] === '[') braceCount++;
      if (content[endIndex] === ']') braceCount--;
      endIndex++;
    }

    const arrayContent = content.substring(startIndex, endIndex - 1);
    
    // Extract IDs
    const idRegex = /id:\s*['"]([^'"]+)['"]/g;
    const ids = [];
    let idMatch;
    while ((idMatch = idRegex.exec(arrayContent)) !== null) {
      ids.push(idMatch[1]);
    }
    return ids;
  } catch (error) {
    console.error(`Error extracting IDs for ${variableName}:`, error);
    return [];
  }
}

// Extract dynamic IDs
const regionIds = extractIds(path.join(srcDir, 'data', 'mockData.ts'), 'regions');
// Players are nested inside teams, so we extract all IDs from the teams block
// This might include team IDs as well, but they will just render as "Player Not Found" which is safe
const playerIds = extractIds(path.join(srcDir, 'data', 'mockData.ts'), 'teams');
const articleIds = extractIds(path.join(srcDir, 'data', 'mockArticles.ts'), 'mockArticles');

console.log(`Found ${regionIds.length} regions, ${playerIds.length} players, ${articleIds.length} articles.`);

// Define routes to prerender
const routes = [
  '/',
  '/tournaments',
  '/tournaments/first-stand-2025',
  '/tournaments/msi-2025',
  '/tournaments/ewc-2025',
  '/tournaments/worlds-2025',
  '/tournaments/1v1-lol',
  '/merchandise/lol-dolls',
  '/teams',
  '/players',
  '/regions',
  '/articles',
  '/about',
  '/contact',
  '/privacy',
  '/cookies',
  '/disclaimer',
  ...regionIds.map(id => `/regions/${id}`),
  ...playerIds.map(id => `/players/${id}`),
  ...articleIds.map(id => `/articles/${id}`)
];

const serverPort = 4173;

async function run() {
  console.log(`Starting prerendering for ${routes.length} routes...`);

  // Start server
  console.log('Starting preview server...');
  const server = spawn(/^win/.test(process.platform) ? 'npm.cmd' : 'npm', ['run', 'preview', '--', '--port', serverPort], {
    cwd: rootDir,
    stdio: 'pipe',
    shell: true
  });

  let serverReady = false;
  
  // Wait for server to be ready
  await new Promise((resolve) => {
    server.stdout.on('data', (data) => {
      const output = data.toString();
      // console.log('[Server]:', output);
      if (output.includes('Local:') && !serverReady) {
        serverReady = true;
        resolve();
      }
    });
    
    server.stderr.on('data', (data) => {
      // console.error('[Server Error]:', data.toString());
    });

    // Fallback timeout
    setTimeout(() => {
        if (!serverReady) {
            console.log('Timeout waiting for server, assuming it is ready...');
            resolve();
        }
    }, 10000);
  });
  console.log('Server started.');

  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  // Set viewport to desktop
  await page.setViewport({ width: 1280, height: 800 });

  let successCount = 0;
  let failCount = 0;

  for (const route of routes) {
    const url = `http://localhost:${serverPort}${route}`;
    // console.log(`Prerendering: ${route}`);

    try {
      // Navigate and wait for network idle
      const response = await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      
      if (response.status() !== 200) {
        console.warn(`Warning: ${route} returned status ${response.status()}`);
      }

      // Small delay for animations/hydration
      await new Promise(r => setTimeout(r, 500));

      const html = await page.content();
      
      // Determine output path
      let relativePath = route.substring(1);
      if (relativePath === '') relativePath = ''; // Root
      
      const outputDir = path.join(distDir, relativePath);
      
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      fs.writeFileSync(path.join(outputDir, 'index.html'), html);
      successCount++;
    } catch (error) {
      console.error(`Error prerendering ${route}:`, error.message);
      failCount++;
    }
  }

  console.log(`Prerendering complete! Success: ${successCount}, Failed: ${failCount}`);

  await browser.close();
  server.kill();
  process.exit(failCount > 0 ? 1 : 0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
