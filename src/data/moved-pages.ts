/**
 * Addresses this site used to serve, and where each one leads now. Search
 * results and links shared elsewhere still point at them, so
 * `src/pages/[...moved].astro` answers each one with a redirect. An old
 * address with nothing to show in its place is left out on purpose: the
 * "not found" page is more honest than an unrelated one.
 *
 * A page published at one of these addresses takes over from its redirect.
 * Remove the entry then, because the sitemap leaves out every address here.
 */

/** Old path, without slashes at either end, to the address that replaces it. */
export const movedPages: Record<string, string> = {
	about: "/",
	"hardware/quoriv1": "/hardware/quori-v1/",
	"hardware/quoriv2": "/hardware/quori-v2/",
};
