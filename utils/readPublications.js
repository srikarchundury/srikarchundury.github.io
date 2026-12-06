import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { decodeSiteData } from './siteDataEncoding';
import { siteConfig } from './siteConfig';

async function fetchSiteData(url) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`Failed to load ${url} (${response.status})`);
	return JSON.parse(new TextDecoder().decode(decodeSiteData(await response.arrayBuffer())));
}

export async function readPublications() {
	const assetPath = resolve(process.cwd(), '../srikarchundury-site-data/json_data/publications.json.bin');
	try {
		const bytes = await readFile(assetPath);
		return JSON.parse(new TextDecoder().decode(decodeSiteData(Uint8Array.from(bytes).buffer)));
	} catch (error) {
		if (error.code !== 'ENOENT') throw error;
	}

	const links = await fetchSiteData(siteConfig.linksUrl);
	return fetchSiteData(links.data.publications);
}
