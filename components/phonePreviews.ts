import { xiaomi17TPost } from "@/data/xiaomi17TPost";
import Xiaomi17TViewer from "./Xiaomi17TViewer";

// Register only verified exact models. A similar name or series must never
// cause a different device to inherit this artwork or the 360° shortcut.
export const phonePreviews = [
  {
    phoneSlug: "xiaomi-17t",
    articleSlug: xiaomi17TPost.slug,
    id: "xiaomi-17t-360",
    Viewer: Xiaomi17TViewer,
  },
] as const;
