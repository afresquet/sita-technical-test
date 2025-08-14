/**
 * Fetches URLs with a maximum of concurrent connections.
 * @param {string[]} urls
 * @param {number} MAX_CONCURRENCY
 */
module.exports = async function fetchWithMaxConcurrency(urls, MAX_CONCURRENCY) {
  const responses = new Array(urls.length);

  const iterator = urlIterator(urls);

  async function worker() {
    for (const { i, url } of iterator) {
      try {
        const response = await fetch(url);

        responses[i] = await response.json();
      } catch (err) {
        responses[i] = err;
      }
    }
  }

  const workers = [];

  for (let i = 0; i < MAX_CONCURRENCY; i++) {
    workers.push(worker());
  }

  await Promise.all(workers);

  return responses;
};

/**
 * Iterator over array of urls.
 * @param {string[]} urls
 */
function* urlIterator(urls) {
  for (let i = 0; i < urls.length; i++) {
    yield { i, url: urls[i] };
  }
}
