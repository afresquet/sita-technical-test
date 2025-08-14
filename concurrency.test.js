const fetchWithMaxConcurrency = require("./concurrency");

describe("fetchWithMaxConcurrency", () => {
  it("fetches all URLs with a concurrency limit", async () => {
    const urls = ["url1", "url2", "url3", "url4", "url5"];
    const MAX_CONCURRENCY = 2;

    let activeRequests = 0;
    let maxActive = 0;

    global.fetch = jest.fn((url) => {
      activeRequests++;
      maxActive = Math.max(maxActive, activeRequests);

      return new Promise((resolve) => {
        setTimeout(() => {
          activeRequests--;

          resolve({ json: () => Promise.resolve(`${url} response`) });
        }, 100);
      });
    });

    const process = fetchWithMaxConcurrency(urls, MAX_CONCURRENCY);

    const responses = await process;

    expect(responses).toEqual([
      "url1 response",
      "url2 response",
      "url3 response",
      "url4 response",
      "url5 response",
    ]);

    expect(maxActive).toBeLessThanOrEqual(MAX_CONCURRENCY);
  });
});
