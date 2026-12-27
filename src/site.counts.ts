import { SITE_COUNTS, siteCountsFor } from "@semio-community/ecosystem-content-schema";
import { assertCountValues, countSectionItems, type CountValues } from "@semio-community/ecosystem-site-core";
import { servicesSections } from "@/react-pages/services/ServicesPage";
import { siteConfig } from "@/site.config";
import { countProjects, countUpcomingEvents } from "@/utils/collections";

/**
 * The counts this site's pages may show, by name, from the shared
 * registry. Page data names one as `{ "count": "projects.all" }` instead of
 * typing the figure, so it never goes stale.
 */
export const siteCounts = siteCountsFor(SITE_COUNTS, siteConfig.siteKey);

/**
 * Each count's value for this build. A count that changes with the date
 * also says when it next changes, which the build publishes in
 * `content-version.json` so the site is rebuilt then. The services are
 * counted from what the Services page lists.
 */
export const siteCountValues = {
	"projects.all": await countProjects(),
	"events.upcoming": await countUpcomingEvents(),
	"semio-community.services": countSectionItems(servicesSections, ["hardware", "software", "research"]),
	"semio-community.hardware-services": countSectionItems(servicesSections, ["hardware"]),
	"semio-community.software-services": countSectionItems(servicesSections, ["software"]),
	"semio-community.research-services": countSectionItems(servicesSections, ["research"]),
} satisfies CountValues;

assertCountValues(siteCounts, siteCountValues);
