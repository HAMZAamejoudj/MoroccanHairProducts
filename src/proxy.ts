import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
// Canonicals and hreflang are written in page metadata, so the Link header is off.
export default createMiddleware({ ...routing, alternateLinks: false });
export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
