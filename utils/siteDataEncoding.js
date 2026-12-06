export const siteDataKey = "chundury";

export function decodeSiteData(buffer, key = siteDataKey) {
	const bytes = new Uint8Array(buffer);
	const keyBytes = Array.from(key, (character) => character.charCodeAt(0));
	for (let i = 0; i < bytes.length; i++) {
		bytes[i] ^= keyBytes[i % keyBytes.length];
	}
	return bytes.buffer;
}
