// Snapshot of @embracethecommunity's real posts, newest first, taken 22 Dec 2026
// (12 posts, the whole account at that date). The Connect page shows these until
// /api/instagram has a token, then uses them only to fill slots behind the live feed.
// Covers are saved in public/connect/ig/<shortcode>.jpg, cropped to the 4:5 tile.
// To refresh by hand: add the new post's shortcode, type and permalink at the top
// and save its cover beside the others. Once the live feed works this can stay as is.

const posts = [
  ['DhHA2ZxyKdU', 'IMAGE', 'p'],
  ['DhFBQC7kpFF', 'CAROUSEL_ALBUM', 'p'],
  ['DhBwr0IEqkX', 'CAROUSEL_ALBUM', 'p'],
  ['Dg_8kVySZbA', 'VIDEO', 'reel'],
  ['Dg0xV2MyWOm', 'IMAGE', 'p'],
  ['Dgs5VfmErZ9', 'CAROUSEL_ALBUM', 'p'],
  ['DgqQSNaSPiD', 'VIDEO', 'reel'],
  ['DgidyESyTFD', 'IMAGE', 'p'],
  ['DgdkfCWyDMm', 'IMAGE', 'p'],
  ['DgW1lpRy0DU', 'VIDEO', 'reel'],
  ['DgOk-xWg1wq', 'IMAGE', 'p'],
  ['DgE7v87PNFd', 'IMAGE', 'p'],
]

export const RECENT_POSTS = posts.map(([code, type, path]) => ({
  id: `recent-${code}`,
  code,
  type,
  image: `/connect/ig/${code}.jpg`,
  permalink: `https://www.instagram.com/${path}/${code}/`,
}))

// Pulls the shortcode out of any post or reel permalink, so a live post and its
// snapshot copy are recognised as the same post.
export function shortcodeOf(permalink = '') {
  const m = permalink.match(/instagram\.com\/(?:[^/]+\/)?(?:p|reel|tv)\/([A-Za-z0-9_-]+)/)
  return m ? m[1] : null
}
