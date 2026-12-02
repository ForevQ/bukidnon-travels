import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

// Build-time only: the production build calls this to pre-render the page into
// static HTML, so search engines and link-preview bots see the full content
// without running JavaScript.
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
