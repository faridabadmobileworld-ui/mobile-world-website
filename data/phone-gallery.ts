// Local catalogue images only. Detail frames refer to the named source, never a colour swap.
export type PhoneGalleryView = {
  src: string;
  width: number;
  height: number;
  label: string;
  alt: string;
  crop?: { aspectRatio: string; width: string; left: string; top: string };
};

export type PhoneGallery = {
  name: string;
  views: PhoneGalleryView[];
  /** Zero-based view index. Position and size are percentages of the stage, tilt is in degrees. */
  hero: { view: number; from: string; to: string; x: number; y: number; size: number; tilt: number };
};

export const phoneGalleries: Record<string, PhoneGallery> = {
  "xiaomi-xiaomi-17t": {
    name: "Xiaomi 17T",
    hero: {"view": 1, "from": "#FFF0F3", "to": "#C9DAFA", "x": 51, "y": 50, "size": 80, "tilt": -8},
    views: [
      {"src": "/images/xiaomi-17t-official-colours.png", "width": 983, "height": 1033, "label": "Colours", "alt": "Xiaomi 17T · Violet, Blue और Black में Phone का Front और Back"},
      {"src": "/images/xiaomi-17t-official-colours.png", "width": 983, "height": 1033, "label": "Violet", "alt": "Xiaomi 17T · Violet में Phone का Front और Back", "crop": {"aspectRatio": "458/741", "width": "214.62882%", "left": "0%", "top": "0%"}},
      {"src": "/images/xiaomi-17t-official-colours.png", "width": 983, "height": 1033, "label": "Blue व Black", "alt": "Xiaomi 17T · Blue और Black में Phone का Back", "crop": {"aspectRatio": "521/741", "width": "188.67562%", "left": "-88.67562%", "top": "0%"}},
      {"src": "/images/xiaomi-17t-official-colours.png", "width": 983, "height": 1033, "label": "Camera", "alt": "Xiaomi 17T · Blue में Camera और Flash की झलक", "crop": {"aspectRatio": "278/278", "width": "353.59712%", "left": "-158.63309%", "top": "0%"}},
      {"src": "/images/xiaomi-17t-official-colours.png", "width": 983, "height": 1033, "label": "Buttons", "alt": "Xiaomi 17T · Violet में Frame और Side Buttons", "crop": {"aspectRatio": "158/260", "width": "622.1519%", "left": "0%", "top": "-53.07692%"}},
    ],
  },
};
