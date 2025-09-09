import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RelayEnvironmentProvider } from "react-relay";
import { Environment, Network } from "relay-runtime";
import type { FetchFunction } from "relay-runtime";

const HTTP_ENDPOINT = "http://localhost:61923/graphql";

const fetchGraphQL: FetchFunction = async (request, variables) => {
  const resp = await fetch(HTTP_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: request.text, variables }),
  });
  if (!resp.ok) {
    throw new Error("Response failed.");
  }
  const json = await resp.json()

  // Check for GraphQL errors and handle them gracefully
  if (json.errors && json.errors.length > 0) {
    const error = json.errors[0]
    // For duplicate task errors, we'll let the component handle it
    if (error.message && error.message.includes('already exists')) {
      // Return the error in a way that Relay can handle
      throw new Error(error.message)
    }
    // For other errors, throw them as well
    throw new Error(error.message || 'GraphQL error occurred')
  }

  // Relay expects record `id` values to be strings. Some backends return Int for id.
  // Coerce all numeric `id` fields in the response to strings to avoid
  // RelayResponseNormalizer errors.
  const convertIds = (value: any): any => {
    if (Array.isArray(value)) return value.map(convertIds)
    if (value && typeof value === 'object') {
      const out: any = {}
      for (const k of Object.keys(value)) {
        const v = value[k]
        if (k === 'id' && (typeof v === 'number' || typeof v === 'bigint')) {
          out[k] = String(v)
        } else {
          out[k] = convertIds(v)
        }
      }
      return out
    }
    return value
  }

  if (json && typeof json === 'object' && json.data) {
    json.data = convertIds(json.data)
  }

  return json
};

const environment = new Environment({
  network: Network.create(fetchGraphQL),
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RelayEnvironmentProvider environment={environment}>
      <Suspense fallback="Loading...">
        <App />
      </Suspense>
    </RelayEnvironmentProvider>
  </StrictMode>,
)
