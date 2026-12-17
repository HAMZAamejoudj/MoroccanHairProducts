import { contentPage } from "@/components/ContentPage";
const page = contentPage("quality", "/quality", "documents");
export const generateMetadata = page.generateMetadata;
export default page.Page;
