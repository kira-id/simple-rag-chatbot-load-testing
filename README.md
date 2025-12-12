# Load Test Your Vector Search API Before It Breaks

This repository provides a focused, production-ready load testing tool for vector search APIs using [k6](https://k6.io/). It generates realistic concurrent traffic by sending random vectors to your endpoint and measuring how it performs under pressure - perfect for validating RAG chatbots, semantic search backends, or any vector similarity service before deployment.

## The Problem This Solves

Vector search is the hidden bottleneck in modern AI applications. When you're building a RAG chatbot or semantic search system, the retrieval step - finding nearest neighbors in high-dimensional space - often becomes the performance bottleneck under real user load. This tool lets you stress-test that critical component in isolation, so you can catch scalability issues before they impact users.

## When You Need This

- **Before launching your RAG application**: Validate your vector database can handle production traffic
- **Capacity planning**: Discover your breaking point and scale infrastructure proactively
- **Performance regression testing**: Catch slowdowns after model updates or index changes
- **Vendor benchmarking**: Compare Pinecone, Weaviate, Qdrant, Milvus, or custom solutions under identical load conditions

## Quick Start

1. Install k6 (see [Installation](#installation) below)
2. Configure your API endpoint in `env.js`
3. Launch a test with 100 concurrent users for 30 seconds:

```bash
k6 run -e TOP_N=3 --vus 100 --duration 30s script.js
```

## Installation

### Ubuntu/Debian Setup

```bash
# Add k6 signing key
sudo gpg -k
sudo gpg --no-default-keyring \
         --keyring /usr/share/keyrings/k6-archive-keyring.gpg \
         --keyserver hkp://keyserver.ubuntu.com:80 \
         --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69

# Add repository and install
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | \
sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

For macOS, Windows, or other platforms, follow the [official k6 installation guide](https://k6.io/docs/get-started/installation/).

## Configuration

Edit `env.js` with your API details:

```javascript
export const url = 'https://your-api.example.com/v1/vector/search';
export const api_key = 'your-api-key-here';
export const vector_dim = 768; // Match your embedding dimension
```

## Running Tests

### Basic Test
```bash
k6 run script.js
```

### Custom Load Scenarios
```bash
# 100 users, 30 seconds, top-3 results
k6 run -e TOP_N=3 --vus 100 --duration 30s script.js

# 500 users, 5 minutes, top-5 results
k6 run -e TOP_N=5 --vus 500 --duration 5m script.js
```

## Understanding Results

The tool outputs key metrics in real-time:

- **Latency**: P95/P99 response times
- **Throughput**: Requests per second your API can handle
- **Error Rate**: Failed requests and invalid responses

For advanced analysis, pipe output to files or integrate with monitoring tools like Grafana.

## Current Capabilities

✅ **Configurable vector generation**: Set any embedding dimension
✅ **Top-N flexibility**: Test different result sizes via environment variable
✅ **API key authentication**: Secure endpoint access
✅ **Automatic health checks**: Validates 200 responses and JSON parsing
✅ **Concurrent user simulation**: Realistic load patterns

## Known Limitations

- **Uniform random vectors**: Doesn't simulate real embedding distributions
- **No query logging**: Cannot replay or inspect specific test vectors
- **Single endpoint**: Tests one URL at a time
- **Basic authentication**: API keys only (no OAuth/JWT)

## Contributing

This project welcomes contributions under Apache-2.0 license. Help wanted for:

- Realistic vector distribution generators
- Multi-endpoint and A/B testing
- Advanced authentication methods
- Query logging and replay features

## License

Apache License 2.0 - see [LICENSE](LICENSE) file for details.
