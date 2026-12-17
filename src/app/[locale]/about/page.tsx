import { contentPage } from "@/components/ContentPage";
const page = contentPage("about", "/about");
export const generateMetadata = page.generateMetadata;
export default page.Page;
