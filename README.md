# Simple RAG Chatbot Load Testing

This repository provides a simple, focused load-testing harness for vector-search APIs using [k6](https://k6.io/).
It simulates concurrent users sending random vectors and requesting the top-N nearest neighbors, helping you validate performance and scalability before deploying your RAG (Retrieval-Augmented Generation) chatbot or semantic-search backend.

## Why This Repository

When you build a RAG chatbot or any system that relies on vector similarity search, the retrieval step is often the bottleneck.
This repo lets you stress-test that step in isolation: generate synthetic queries, fire them at your API endpoint, and measure latency, throughput, and error rates under load.

## Use Cases

- **Pre-launch validation**: Confirm your vector DB (Pinecone, Weaviate, Qdrant, Milvus, etc.) can handle the expected traffic.
- **Capacity planning**: Find the breaking point so you can scale infrastructure before users notice.
- **Regression testing**: Catch performance regressions after index updates or model changes.
- **Benchmarking**: Compare different vector DBs or indexing strategies under identical load.

## Quick Start

1. Install k6 (see [Installation](#installation) below).
2. Set your API endpoint and key in `env.js`.
3. Run a 30-second test with 100 virtual users:

```bash
k6 run -e TOP_N=3 --vus 100 --duration 30s script.js
```

## Installation

### Install k6 on Ubuntu/Debian

```bash
# Add the k6 signing key
sudo gpg -k
sudo gpg --no-default-keyring \
         --keyring /usr/share/keyrings/k6-archive-keyring.gpg \
         --keyserver hkp://keyserver.ubuntu.com:80 \
         --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69

# Add the k6 repository
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | \
sudo tee /etc/apt/sources.list.d/k6.list

# Install k6
sudo apt-get update
sudo apt-get install k6
```

For other platforms, see the [official k6 installation guide](https://k6.io/docs/get-started/installation/).

## Usage

### Configuration

Edit `env.js` to match your environment:

```js
export const url = 'https://your-api.example.com/v1/vector/search';
export const api_key = 'your-api-key-here';
export const vector_dim = 768; // dimension of your embeddings
```

### Running Tests

Basic run (1 VU, 30 s):

```bash
k6 run script.js
```

Customize load:

```bash
# 100 virtual users, 30 seconds, top-3 results
k6 run -e TOP_N=3 --vus 100 --duration 30s script.js

# 500 VUs, 5 minutes, top-5 results
k6 run -e TOP_N=5 --vus 500 --duration 5m script.js
```

### Understanding Results

k6 outputs real-time metrics:

- **http_req_duration**: P95/P99 latency.
- **http_reqs**: Requests per second (throughput).
- **checks**: Pass/fail rate for status 200 and valid JSON responses.

For deeper analysis, pipe output to a file or integrate with Grafana/Prometheus.

## Development Progress

- ✅ Basic load generator with configurable vector dimension and top-N.
- ✅ Environment-based API key and endpoint.
- ✅ Simple health checks (status 200 + JSON parsing).

## What This Repository Does Not Yet Solve

- **No custom vector distributions**: Vectors are uniform random; real-world embeddings may cluster differently.
- **No query logging**: You cannot replay or inspect the exact vectors sent.
- **No multi-endpoint testing**: Only one URL is supported at a time.
- **No authentication beyond API keys**: No OAuth, JWT, or other schemes.

## Contributing

Contributions are welcome under the Apache-2.0 license. Open an issue or submit a PR for:

- Additional vector-generation strategies.
- Support for more authentication methods.
- Logging/replay capabilities.
- Multi-endpoint or A/B testing features.

## License

This project is licensed under the [Apache License 2.0](LICENSE).
