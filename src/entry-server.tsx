// Build-time rendering of the public pages (see scripts/prerender.ts).
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

export const render = (url: string): Promise<string> =>
  new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString();
        done();
      },
      final(done) {
        resolve(html);
        done();
      },
    });
    sink.setDefaultEncoding("utf8");
    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={{}}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>,
      {
        // Wait for every lazy section, and keep them in document order (no
        // streaming placeholders swapped by inline scripts).
        progressiveChunkSize: Number.POSITIVE_INFINITY,
        onAllReady: () => pipe(sink),
        onError: reject,
      },
    );
  });
