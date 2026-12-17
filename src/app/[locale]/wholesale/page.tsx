import { contentPage } from "@/components/ContentPage";
const page = contentPage("wholesale", "/wholesale", "wholesale");
export const generateMetadata = page.generateMetadata;
export default page.Page;
