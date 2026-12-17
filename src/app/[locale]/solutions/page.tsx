import { contentPage } from "@/components/ContentPage";
const page = contentPage("solutions", "/solutions", "wholesale");
export const generateMetadata = page.generateMetadata;
export default page.Page;
// English only until the translation is finished. Other languages return 404 instead of English text.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "en" }];
