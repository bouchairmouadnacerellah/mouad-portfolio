import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Shows the error on screen instead of a blank page, so it can be diagnosed quickly.
class Boundary extends Component<{ children: ReactNode }, { err: Error | null }> {
  state = { err: null as Error | null };
  static getDerivedStateFromError(err: Error) { return { err }; }
  render() {
    return this.state.err
      ? <pre style={{ color: "#fff", background: "#7f1d1d", padding: 24, whiteSpace: "pre-wrap" }}>Something went wrong:{"\n"}{String(this.state.err.stack || this.state.err)}</pre>
      : this.props.children;
  }
}
createRoot(document.getElementById("root")!).render(<StrictMode><Boundary><App /></Boundary></StrictMode>);
