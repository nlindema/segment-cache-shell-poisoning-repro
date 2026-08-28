/** @type {import('next').NextConfig} */
module.exports = {
  cacheComponents: true,
  partialPrefetching: true,
  // Force blocking metadata for every user agent. This is what arms the bug:
  // next build turns it into a PPR-shell bypass rule matching every request.
  htmlLimitedBots: /.*/,
};
