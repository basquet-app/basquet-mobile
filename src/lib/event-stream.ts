// Reads a server-sent event stream. React Native has no EventSource and its fetch can't stream, but XMLHttpRequest's
// responseText grows as data arrives, so new text is cut into events on each progress tick.
export type StreamState = "open" | "closed";

// The `data:` payload of every complete event in this text, and whatever incomplete text is left for next time.
export function parseEvents(buffer: string): { events: string[]; rest: string } {
  const chunks = buffer.split("\n\n");
  const rest = chunks.pop() ?? "";
  const events = chunks.flatMap((chunk) => {
    const data = chunk
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart());
    return data.length ? [data.join("\n")] : [];
  });
  return { events, rest };
}

const RETRY_MS = [1_000, 3_000, 10_000, 30_000];

// Connects, reconnects with backoff when the connection ends, and stops for good when the returned function is called.
export function openEventStream(url: string, onEvent: (data: string) => void, onState: (state: StreamState) => void) {
  let xhr: XMLHttpRequest | null = null;
  let stopped = false;
  let failures = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const connect = () => {
    let seen = 0;
    let buffer = "";
    const request = new XMLHttpRequest();
    xhr = request;
    request.open("GET", url);
    request.setRequestHeader("Accept", "text/event-stream");
    request.onprogress = () => {
      buffer += request.responseText.slice(seen);
      seen = request.responseText.length;
      const { events, rest } = parseEvents(buffer);
      buffer = rest;
      if (events.length) {
        failures = 0;
        onState("open");
      }
      events.forEach(onEvent);
    };
    const retry = () => {
      onState("closed");
      if (stopped) return;
      // Up to half again at random, so thousands of apps dropped by one deploy don't all reconnect in the same second.
      const base = RETRY_MS[Math.min(failures++, RETRY_MS.length - 1)] ?? 30_000;
      timer = setTimeout(connect, base + Math.random() * base * 0.5);
    };
    request.onerror = retry;
    request.onload = retry;
    request.send();
  };
  connect();
  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
    xhr?.abort();
    onState("closed");
  };
}
