// Tells Bing and the other IndexNow search engines that the pages changed (Google
// does not use IndexNow). Run after a deployment: npm run indexnow
// The key is public by design: public/{key}.txt proves that we own the site.
import { PUBLIC_PATHS, SITE_URL } from "../src/data/routeMeta";

const KEY = "a8cf81dec71c1bbbde3c6459752d90b5";
const keyLocation = `${SITE_URL}/${KEY}.txt`;

const keyFile = await fetch(keyLocation);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) throw new Error(`Key file not online yet: ${keyLocation}`);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation,
    urlList: PUBLIC_PATHS.map((path) => `${SITE_URL}${path}`),
  }),
});
if (!response.ok) throw new Error(`IndexNow refused the request: ${response.status} ${await response.text()}`);
console.log(`${PUBLIC_PATHS.length} URLs sent to IndexNow (${response.status}).`);
