// Off-main-thread XOR decode for scrambled assets. Message protocol:
// in:  { id, buffer: ArrayBuffer, key: string } (buffer ownership transferred)
// out: { id, buffer: ArrayBuffer } (decoded buffer, ownership transferred back)
import { decodeSiteData } from './siteDataEncoding';

self.onmessage = (event) => {
	const { id, buffer, key } = event.data;
	const decoded = decodeSiteData(buffer, key);
	self.postMessage({ id, buffer: decoded }, [decoded]);
};
