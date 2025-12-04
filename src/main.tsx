import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api";
// Import the generated route tree
import { getAuthContext } from './lib/auth';
import { routeTree } from "./routeTree.gen";
import './index.css';

// Create a new router instance
// const router = createRouter({ routeTree });
const router = createRouter({
  routeTree,
  context: {
    isAuthenticated: false,
    user: null,
  },
});


// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Render the app
const authContext = getAuthContext();
const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider
      router={router}
      context={authContext}
    />
      </QueryClientProvider>
    </React.StrictMode>
  );
}
