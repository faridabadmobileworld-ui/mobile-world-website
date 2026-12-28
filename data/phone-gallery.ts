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
  "xiaomi-xiaomi-17-17t": {
    name: "Xiaomi 17",
    hero: {"view": 1, "from": "#E7FAF4", "to": "#B8CEDF", "x": 49, "y": 51, "size": 78, "tilt": -6},
    views: [
      {"src": "/images/xiaomi-17-official-colours.png", "width": 843, "height": 643, "label": "Colours", "alt": "Xiaomi 17 · Ice Blue, Venture Green और Black में Phone का Front और Back"},
      {"src": "/images/xiaomi-17-official-colours.png", "width": 843, "height": 643, "label": "Back", "alt": "Xiaomi 17 · Ice Blue, Venture Green और Black में Phone के Back की झलक", "crop": {"aspectRatio": "604/643", "width": "139.56954%", "left": "0%", "top": "0%"}},
      {"src": "/images/xiaomi-17-official-colours.png", "width": 843, "height": 643, "label": "Display", "alt": "Xiaomi 17 · Black में Display की झलक", "crop": {"aspectRatio": "239/643", "width": "352.71967%", "left": "-252.71967%", "top": "0%"}},
      {"src": "/images/xiaomi-17-official-colours.png", "width": 843, "height": 643, "label": "Camera", "alt": "Xiaomi 17 · Venture Green में Camera की झलक", "crop": {"aspectRatio": "209/238", "width": "403.34928%", "left": "-96.17225%", "top": "0%"}},
      {"src": "/images/xiaomi-17-official-colours.png", "width": 843, "height": 643, "label": "Buttons", "alt": "Xiaomi 17 · Ice Blue में Frame और Side Buttons", "crop": {"aspectRatio": "149/237", "width": "565.77181%", "left": "0%", "top": "-46.4135%"}},
    ],
  },
  "xiaomi-xiaomi-17-ultra": {
    name: "Xiaomi 17 Ultra",
    hero: {"view": 1, "from": "#FAF6EB", "to": "#CCD7E3", "x": 51, "y": 50, "size": 81, "tilt": 5},
    views: [
      {"src": "/images/xiaomi-17-ultra-official-colours.png", "width": 1226, "height": 1024, "label": "Colours", "alt": "Xiaomi 17 Ultra · White और Black में Phone का Front और Back"},
      {"src": "/images/xiaomi-17-ultra-official-colours.png", "width": 1226, "height": 1024, "label": "Back", "alt": "Xiaomi 17 Ultra · White और Black में Phone के Back की झलक", "crop": {"aspectRatio": "430/600", "width": "285.11628%", "left": "-65.5814%", "top": "-42.5%"}},
      {"src": "/images/xiaomi-17-ultra-official-colours.png", "width": 1226, "height": 1024, "label": "Display", "alt": "Xiaomi 17 Ultra · Black में Display की झलक", "crop": {"aspectRatio": "244/600", "width": "502.45902%", "left": "-291.80328%", "top": "-41.66667%"}},
      {"src": "/images/xiaomi-17-ultra-official-colours.png", "width": 1226, "height": 1024, "label": "Camera", "alt": "Xiaomi 17 Ultra · White में Camera की झलक", "crop": {"aspectRatio": "221/259", "width": "554.75113%", "left": "-129.41176%", "top": "-101.9305%"}},
      {"src": "/images/xiaomi-17-ultra-official-colours.png", "width": 1226, "height": 1024, "label": "Buttons", "alt": "Xiaomi 17 Ultra · White में Frame और Side Buttons", "crop": {"aspectRatio": "131/224", "width": "935.87786%", "left": "-216.03053%", "top": "-154.01786%"}},
    ],
  },
  "xiaomi-redmi-17": {
    name: "REDMI 17 5G",
    hero: {"view": 1, "from": "#FFF3DA", "to": "#FFC6AC", "x": 50, "y": 51, "size": 77, "tilt": -7},
    views: [
      {"src": "/images/redmi-17-official-colours.png", "width": 837, "height": 630, "label": "Colours", "alt": "REDMI 17 5G · Absolute Black, Endless Blue और Eternal Orange में Phone का Front और Back"},
      {"src": "/images/redmi-17-official-colours.png", "width": 837, "height": 630, "label": "Back", "alt": "REDMI 17 5G · Absolute Black, Endless Blue और Eternal Orange में Phone के Back की झलक", "crop": {"aspectRatio": "580/630", "width": "144.31034%", "left": "0%", "top": "0%"}},
      {"src": "/images/redmi-17-official-colours.png", "width": 837, "height": 630, "label": "Display", "alt": "REDMI 17 5G · Eternal Orange में Display की झलक", "crop": {"aspectRatio": "243/630", "width": "344.44444%", "left": "-244.44444%", "top": "0%"}},
      {"src": "/images/redmi-17-official-colours.png", "width": 837, "height": 630, "label": "Camera", "alt": "REDMI 17 5G · Eternal Orange में Camera की झलक", "crop": {"aspectRatio": "230/230", "width": "363.91304%", "left": "-146.52174%", "top": "0%"}},
      {"src": "/images/redmi-17-official-colours.png", "width": 837, "height": 630, "label": "Buttons", "alt": "REDMI 17 5G · Endless Blue में Frame और Side Buttons", "crop": {"aspectRatio": "165/219", "width": "507.27273%", "left": "-103.63636%", "top": "-57.99087%"}},
    ],
  },
  "xiaomi-redmi-17c-5g": {
    name: "REDMI 17C 5G",
    hero: {"view": 2, "from": "#F8EDDF", "to": "#DCC6E9", "x": 48, "y": 50, "size": 82, "tilt": -9},
    views: [
      {"src": "/images/redmi-17c-official-colours.png", "width": 643, "height": 530, "label": "Colours", "alt": "REDMI 17C 5G · Dark Night, Coffee Brew और Purple Dawn में Phone का Back"},
      {"src": "/images/redmi-17c-official-colours.png", "width": 643, "height": 530, "label": "Dark Night", "alt": "REDMI 17C 5G · Dark Night में Phone के Back की झलक", "crop": {"aspectRatio": "197/530", "width": "326.39594%", "left": "0%", "top": "0%"}},
      {"src": "/images/redmi-17c-official-colours.png", "width": 643, "height": 530, "label": "Coffee Brew", "alt": "REDMI 17C 5G · Coffee Brew में Phone के Back की झलक", "crop": {"aspectRatio": "249/530", "width": "258.23293%", "left": "-79.11647%", "top": "0%"}},
      {"src": "/images/redmi-17c-official-colours.png", "width": 643, "height": 530, "label": "Purple Dawn", "alt": "REDMI 17C 5G · Purple Dawn में Phone के Back की झलक", "crop": {"aspectRatio": "197/530", "width": "326.39594%", "left": "-226.39594%", "top": "0%"}},
      {"src": "/images/redmi-17c-official-colours.png", "width": 643, "height": 530, "label": "Camera", "alt": "REDMI 17C 5G · Coffee Brew में Camera की झलक", "crop": {"aspectRatio": "205/205", "width": "313.65854%", "left": "-96.58537%", "top": "0%"}},
      {"src": "/images/redmi-17c-official-colours.png", "width": 643, "height": 530, "label": "Buttons", "alt": "REDMI 17C 5G · Purple Dawn में Frame और Side Buttons", "crop": {"aspectRatio": "154/215", "width": "417.53247%", "left": "-289.61039%", "top": "-42.7907%"}},
    ],
  },
  "xiaomi-redmi-note-17": {
    name: "REDMI Note 17 5G",
    hero: {"view": 1, "from": "#F3EEFF", "to": "#B8E2F2", "x": 49, "y": 49, "size": 78, "tilt": 7},
    views: [
      {"src": "/images/redmi-note-17-official-colours.png", "width": 878, "height": 736, "label": "Colours", "alt": "REDMI Note 17 5G · Starlight Purple, Dark Night और Arctic Blue में Phone का Front और Back"},
      {"src": "/images/redmi-note-17-official-colours.png", "width": 878, "height": 736, "label": "Back", "alt": "REDMI Note 17 5G · Starlight Purple, Dark Night और Arctic Blue में Phone के Back की झलक", "crop": {"aspectRatio": "592/736", "width": "148.31081%", "left": "0%", "top": "0%"}},
      {"src": "/images/redmi-note-17-official-colours.png", "width": 878, "height": 736, "label": "Display", "alt": "REDMI Note 17 5G · Arctic Blue में Display की झलक", "crop": {"aspectRatio": "276/736", "width": "318.11594%", "left": "-218.11594%", "top": "0%"}},
      {"src": "/images/redmi-note-17-official-colours.png", "width": 878, "height": 736, "label": "Camera", "alt": "REDMI Note 17 5G · Arctic Blue में Camera की झलक", "crop": {"aspectRatio": "257/257", "width": "341.63424%", "left": "-119.06615%", "top": "0%"}},
      {"src": "/images/redmi-note-17-official-colours.png", "width": 878, "height": 736, "label": "Buttons", "alt": "REDMI Note 17 5G · Starlight Purple में Frame और Side Buttons", "crop": {"aspectRatio": "152/250", "width": "577.63158%", "left": "0%", "top": "-52.4%"}},
    ],
  },
  "xiaomi-redmi-note-17-pro": {
    name: "REDMI Note 17 Pro 5G",
    hero: {"view": 2, "from": "#ECEEFF", "to": "#AECDEB", "x": 51, "y": 50, "size": 82, "tilt": 9},
    views: [
      {"src": "/images/redmi-note-17-pro-official-colours.png", "width": 913, "height": 758, "label": "Colours", "alt": "REDMI Note 17 Pro 5G · Stealth Black, Purple Vibe और Cloud Blue में Phone का Front और Back"},
      {"src": "/images/redmi-note-17-pro-official-colours.png", "width": 913, "height": 758, "label": "Back", "alt": "REDMI Note 17 Pro 5G · Stealth Black, Purple Vibe और Cloud Blue में Phone के Back की झलक", "crop": {"aspectRatio": "627/758", "width": "145.61404%", "left": "0%", "top": "0%"}},
      {"src": "/images/redmi-note-17-pro-official-colours.png", "width": 913, "height": 758, "label": "Display", "alt": "REDMI Note 17 Pro 5G · Cloud Blue में Display की झलक", "crop": {"aspectRatio": "286/758", "width": "319.23077%", "left": "-219.23077%", "top": "0%"}},
      {"src": "/images/redmi-note-17-pro-official-colours.png", "width": 913, "height": 758, "label": "Camera", "alt": "REDMI Note 17 Pro 5G · Cloud Blue में Camera की झलक", "crop": {"aspectRatio": "270/270", "width": "338.14815%", "left": "-125.18519%", "top": "0%"}},
      {"src": "/images/redmi-note-17-pro-official-colours.png", "width": 913, "height": 758, "label": "Buttons", "alt": "REDMI Note 17 Pro 5G · Purple Vibe में Frame और Side Buttons", "crop": {"aspectRatio": "170/248", "width": "537.05882%", "left": "-98.23529%", "top": "-61.69355%"}},
    ],
  },
  "xiaomi-redmi-note-17-pro-max": {
    name: "REDMI Note 17 Pro Max 5G",
    hero: {"view": 5, "from": "#FFF0E5", "to": "#EDCDDF", "x": 50, "y": 49, "size": 80, "tilt": -8},
    views: [
      {"src": "/images/redmi-note-17-pro-max-official-black.png", "width": 277, "height": 760, "label": "Stealth Black", "alt": "REDMI Note 17 Pro Max 5G · Stealth Black में Phone का Back"},
      {"src": "/images/redmi-note-17-pro-max-official-black.png", "width": 277, "height": 760, "label": "Camera", "alt": "REDMI Note 17 Pro Max 5G · Stealth Black में Camera की झलक", "crop": {"aspectRatio": "269/269", "width": "102.97398%", "left": "0%", "top": "0%"}},
      {"src": "/images/redmi-note-17-pro-max-official-black.png", "width": 277, "height": 760, "label": "Buttons", "alt": "REDMI Note 17 Pro Max 5G · Stealth Black में Frame और Side Buttons", "crop": {"aspectRatio": "170/254", "width": "162.94118%", "left": "0%", "top": "-57.87402%"}},
      {"src": "/images/redmi-note-17-pro-max-official-black.png", "width": 277, "height": 760, "label": "Finish", "alt": "REDMI Note 17 Pro Max 5G · Stealth Black में Back की Finish", "crop": {"aspectRatio": "277/293", "width": "100%", "left": "0%", "top": "-159.38567%"}},
      {"src": "/images/redmi-note-17-pro-max-green-official.webp", "width": 277, "height": 760, "label": "Matcha Green", "alt": "REDMI Note 17 Pro Max 5G · Matcha Green में Phone का Back"},
      {"src": "/images/redmi-note-17-pro-max-white-official.webp", "width": 277, "height": 760, "label": "Secret Sunrise", "alt": "REDMI Note 17 Pro Max 5G · Secret Sunrise में Phone का Back"},
    ],
  },
  "xiaomi-redmi-note-14-5g": {
    name: "Redmi Note 14 5G",
    hero: {"view": 1, "from": "#EDFFF2", "to": "#BDDDD9", "x": 50, "y": 50, "size": 82, "tilt": -7},
    views: [
      {"src": "/images/redmi-note-14/redmi-note-14-5g-ivy-green.webp", "width": 800, "height": 800, "label": "Ivy Green", "alt": "Redmi Note 14 5G · Ivy Green में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-ivy-green.webp", "width": 800, "height": 800, "label": "Camera", "alt": "Redmi Note 14 5G · Ivy Green में Camera की झलक", "crop": {"aspectRatio": "248/248", "width": "322.58065%", "left": "-43.95161%", "top": "-17.74194%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-ivy-green.webp", "width": 800, "height": 800, "label": "Back detail", "alt": "Redmi Note 14 5G · Ivy Green में Phone के Back की झलक", "crop": {"aspectRatio": "257/722", "width": "311.28405%", "left": "-40.07782%", "top": "-5.40166%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-ivy-green.webp", "width": 800, "height": 800, "label": "Front Camera", "alt": "Redmi Note 14 5G · Ivy Green में Front Camera की झलक", "crop": {"aspectRatio": "343/95", "width": "233.23615%", "left": "-105.24781%", "top": "-34.73684%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-mystique-white.webp", "width": 800, "height": 800, "label": "Mystique White", "alt": "Redmi Note 14 5G · Mystique White में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-phantom-purple.webp", "width": 800, "height": 800, "label": "Phantom Purple", "alt": "Redmi Note 14 5G · Phantom Purple में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-titan-black.webp", "width": 800, "height": 800, "label": "Titan Black", "alt": "Redmi Note 14 5G · Titan Black में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-5g-crimson-art.webp", "width": 1600, "height": 1600, "label": "Crimson Art", "alt": "Redmi Note 14 5G · Crimson Art में Phone का Front और Back"},
    ],
  },
  "xiaomi-redmi-note-14-pro-plus-5g": {
    name: "Redmi Note 14 Pro+ 5G",
    hero: {"view": 1, "from": "#FFF8EB", "to": "#F1CCBB", "x": 52, "y": 50, "size": 80, "tilt": 8},
    views: [
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-champagne-gold.webp", "width": 1600, "height": 1600, "label": "Champagne Gold", "alt": "Redmi Note 14 Pro+ 5G · Champagne Gold में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-champagne-gold.webp", "width": 1600, "height": 1600, "label": "Camera", "alt": "Redmi Note 14 Pro+ 5G · Champagne Gold में Camera की झलक", "crop": {"aspectRatio": "540/540", "width": "296.2963%", "left": "-38.14815%", "top": "-13.88889%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-champagne-gold.webp", "width": 1600, "height": 1600, "label": "Back detail", "alt": "Redmi Note 14 Pro+ 5G · Champagne Gold में Phone के Back की झलक", "crop": {"aspectRatio": "626/1556", "width": "255.59105%", "left": "-19.32907%", "top": "-1.34961%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-champagne-gold.webp", "width": 1600, "height": 1600, "label": "Front Camera", "alt": "Redmi Note 14 Pro+ 5G · Champagne Gold में Front Camera की झलक", "crop": {"aspectRatio": "750/350", "width": "213.33333%", "left": "-99.86667%", "top": "-4%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-phantom-purple.webp", "width": 800, "height": 800, "label": "Phantom Purple", "alt": "Redmi Note 14 Pro+ 5G · Phantom Purple में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-spectre-blue.webp", "width": 800, "height": 800, "label": "Spectre Blue", "alt": "Redmi Note 14 Pro+ 5G · Spectre Blue में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-pro-plus-5g-titan-black.webp", "width": 800, "height": 800, "label": "Titan Black", "alt": "Redmi Note 14 Pro+ 5G · Titan Black में Phone का Front और Back"},
    ],
  },
  "xiaomi-redmi-note-14-se-5g": {
    name: "Redmi Note 14 SE 5G",
    hero: {"view": 1, "from": "#FEF0F2", "to": "#E3B3C7", "x": 49, "y": 50, "size": 80, "tilt": -8},
    views: [
      {"src": "/images/redmi-note-14/redmi-note-14-se-5g-crimson-art.webp", "width": 1600, "height": 1600, "label": "Crimson Art", "alt": "Redmi Note 14 SE 5G · Crimson Art में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-se-5g-crimson-art.webp", "width": 1600, "height": 1600, "label": "Camera", "alt": "Redmi Note 14 SE 5G · Crimson Art में Camera की झलक", "crop": {"aspectRatio": "501/514", "width": "319.36128%", "left": "-39.32136%", "top": "-8.56031%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-se-5g-crimson-art.webp", "width": 1600, "height": 1600, "label": "Back detail", "alt": "Redmi Note 14 SE 5G · Crimson Art में Phone के Back की झलक", "crop": {"aspectRatio": "516/1522", "width": "310.07752%", "left": "-35.27132%", "top": "-2.43101%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-se-5g-crimson-art.webp", "width": 1600, "height": 1600, "label": "Front Camera", "alt": "Redmi Note 14 SE 5G · Crimson Art में Front Camera की झलक", "crop": {"aspectRatio": "748/222", "width": "213.90374%", "left": "-93.71658%", "top": "-7.65766%"}},
      {"src": "/images/redmi-note-14/redmi-note-14-se-5g-mystique-white.webp", "width": 1600, "height": 1600, "label": "Mystique White", "alt": "Redmi Note 14 SE 5G · Mystique White में Phone का Front और Back"},
      {"src": "/images/redmi-note-14/redmi-note-14-se-5g-titan-black.webp", "width": 1600, "height": 1600, "label": "Titan Black", "alt": "Redmi Note 14 SE 5G · Titan Black में Phone का Front और Back"},
    ],
  },
  "xiaomi-redmi-note-15-pro": {
    name: "REDMI Note 15 Pro+ 5G",
    hero: {"view": 0, "from": "#EDF4FC", "to": "#B6C7DA", "x": 50, "y": 50, "size": 79, "tilt": 5},
    views: [
      {"src": "/images/mw-studio-xiaomi-redmi-note-15-pro.webp", "width": 1600, "height": 1600, "label": "Front और Back", "alt": "REDMI Note 15 Pro+ 5G · Phone का Front और Back"},
      {"src": "/images/mw-studio-xiaomi-redmi-note-15-pro.webp", "width": 1600, "height": 1600, "label": "Camera detail", "alt": "REDMI Note 15 Pro+ 5G · Back पर Camera की झलक", "crop": {"aspectRatio": "430/540", "width": "372.09302%", "left": "-218.13953%", "top": "-23.33333%"}},
      {"src": "/images/mw-studio-xiaomi-redmi-note-15-pro.webp", "width": 1600, "height": 1600, "label": "Front Camera", "alt": "REDMI Note 15 Pro+ 5G · Front Camera की झलक", "crop": {"aspectRatio": "713/169", "width": "224.40393%", "left": "-29.87377%", "top": "-26.0355%"}},
      {"src": "/images/mw-studio-xiaomi-redmi-note-15-pro.webp", "width": 1600, "height": 1600, "label": "Back finish", "alt": "REDMI Note 15 Pro+ 5G · Back की Finish", "crop": {"aspectRatio": "470/740", "width": "340.42553%", "left": "-199.57447%", "top": "-109.32432%"}},
    ],
  },
  "vivo-v80-fe": {
    name: "vivo V80 FE",
    hero: {"view": 0, "from": "#FFE6EA", "to": "#EDBABA", "x": 51, "y": 49, "size": 83, "tilt": 8},
    views: [
      {"src": "/images/vivo-v80-fe-canyon-red.webp", "width": 640, "height": 640, "label": "Canyon Red", "alt": "vivo V80 FE · Canyon Red में Phone का Front और Back"},
      {"src": "/images/vivo-v80-fe-canyon-red.webp", "width": 640, "height": 640, "label": "Canyon Red · Camera", "alt": "vivo V80 FE · Canyon Red में Camera की झलक", "crop": {"aspectRatio": "192/205", "width": "333.33333%", "left": "-40.10417%", "top": "-9.26829%"}},
      {"src": "/images/vivo-v80-fe-canyon-red.webp", "width": 640, "height": 640, "label": "Canyon Red · Display", "alt": "vivo V80 FE · Canyon Red में Phone का Display", "crop": {"aspectRatio": "275/588", "width": "232.72727%", "left": "-97.81818%", "top": "-4.42177%"}},
      {"src": "/images/vivo-v80-fe-mist-green.webp", "width": 640, "height": 640, "label": "Mist Green", "alt": "vivo V80 FE · Mist Green में Phone का Front और Back"},
      {"src": "/images/vivo-v80-fe-mist-green.webp", "width": 640, "height": 640, "label": "Mist Green · Camera", "alt": "vivo V80 FE · Mist Green में Camera की झलक", "crop": {"aspectRatio": "192/205", "width": "333.33333%", "left": "-40.10417%", "top": "-9.26829%"}},
      {"src": "/images/vivo-v80-fe-mist-green.webp", "width": 640, "height": 640, "label": "Mist Green · Display", "alt": "vivo V80 FE · Mist Green में Phone का Display", "crop": {"aspectRatio": "275/588", "width": "232.72727%", "left": "-97.81818%", "top": "-4.42177%"}},
      {"src": "/images/vivo-v80-fe-space-black.webp", "width": 640, "height": 640, "label": "Space Black", "alt": "vivo V80 FE · Space Black में Phone का Front और Back"},
      {"src": "/images/vivo-v80-fe-space-black.webp", "width": 640, "height": 640, "label": "Space Black · Camera", "alt": "vivo V80 FE · Space Black में Camera की झलक", "crop": {"aspectRatio": "192/205", "width": "333.33333%", "left": "-40.10417%", "top": "-9.26829%"}},
      {"src": "/images/vivo-v80-fe-space-black.webp", "width": 640, "height": 640, "label": "Space Black · Display", "alt": "vivo V80 FE · Space Black में Phone का Display", "crop": {"aspectRatio": "275/588", "width": "232.72727%", "left": "-97.81818%", "top": "-4.42177%"}},
    ],
  },
  "vivo-vivo-v80-5g": {
    name: "vivo V80 5G",
    hero: {"view": 0, "from": "#FFF1CF", "to": "#FFCCAB", "x": 49, "y": 50, "size": 84, "tilt": -7},
    views: [
      {"src": "/images/vivo-v80-sunrise-official.png", "width": 640, "height": 640, "label": "Front और Back", "alt": "vivo V80 5G · Sunrise Anthem में Phone का Front और Back"},
      {"src": "/images/vivo-v80-sunrise-official.png", "width": 640, "height": 640, "label": "Camera", "alt": "vivo V80 5G · Sunrise Anthem में Camera की झलक", "crop": {"aspectRatio": "192/205", "width": "333.33333%", "left": "-40.10417%", "top": "-9.26829%"}},
      {"src": "/images/vivo-v80-sunrise-official.png", "width": 640, "height": 640, "label": "Display", "alt": "vivo V80 5G · Sunrise Anthem में Phone का Display", "crop": {"aspectRatio": "275/588", "width": "232.72727%", "left": "-97.81818%", "top": "-4.42177%"}},
    ],
  },
  "apple-iphone-18-pro": {
    name: "iPhone 18 Pro",
    hero: {"view": 1, "from": "#F4F6FE", "to": "#CEDAE5", "x": 51, "y": 51, "size": 78, "tilt": -6},
    views: [
      {"src": "/images/iphone-18-pro-official-rear.jpg", "width": 346, "height": 784, "label": "Back", "alt": "iPhone 18 Pro · Silver में Phone का Back"},
      {"src": "/images/iphone-18-pro-official.jpg", "width": 724, "height": 540, "label": "Camera", "alt": "iPhone 18 Pro · Silver में Camera की झलक"},
      {"src": "/images/iphone-18-pro-official-rear.jpg", "width": 346, "height": 784, "label": "Finish", "alt": "iPhone 18 Pro · Silver में Apple Logo और Back की Finish", "crop": {"aspectRatio": "222/235", "width": "155.85586%", "left": "-27.92793%", "top": "-210.21277%"}},
    ],
  },
  "apple-iphone-18-pro-max": {
    name: "iPhone 18 Pro Max",
    hero: {"view": 1, "from": "#FBE8ED", "to": "#EAC6D1", "x": 49, "y": 50, "size": 78, "tilt": 6},
    views: [
      {"src": "/images/iphone-18-pro-max-official-rear.jpg", "width": 346, "height": 784, "label": "Back", "alt": "iPhone 18 Pro Max · Burgundy में Phone का Back"},
      {"src": "/images/iphone-18-pro-max-official.jpg", "width": 724, "height": 540, "label": "Camera", "alt": "iPhone 18 Pro Max · Burgundy में Camera की झलक"},
      {"src": "/images/iphone-18-pro-max-official-rear.jpg", "width": 346, "height": 784, "label": "Finish", "alt": "iPhone 18 Pro Max · Burgundy में Apple Logo और Back की Finish", "crop": {"aspectRatio": "222/235", "width": "155.85586%", "left": "-27.92793%", "top": "-210.21277%"}},
    ],
  },
  "nothing-nothing-phone-3": {
    name: "Nothing Phone (3)",
    hero: {"view": 0, "from": "#F3F4FA", "to": "#CAD9E7", "x": 51, "y": 50, "size": 92, "tilt": 9},
    views: [
      {"src": "/images/nothing-phone-3-official-white.png", "width": 1352, "height": 1352, "label": "Back", "alt": "Nothing Phone (3) · White में Phone का Back"},
      {"src": "/images/nothing-phone-3-official-white.png", "width": 1352, "height": 1352, "label": "Camera और Glyph", "alt": "Nothing Phone (3) · White में Camera और Glyph की झलक", "crop": {"aspectRatio": "486/365", "width": "278.1893%", "left": "-89.09465%", "top": "-55.61644%"}},
    ],
  },
  "nothing-nothing-phone-3a": {
    name: "Nothing Phone (3a)",
    hero: {"view": 0, "from": "#E6EDFC", "to": "#BDCDD9", "x": 49, "y": 50, "size": 92, "tilt": -8},
    views: [
      {"src": "/images/nothing-phone-3a-official-black.png", "width": 1352, "height": 1352, "label": "Back", "alt": "Nothing Phone (3a) · Black में Phone का Back"},
      {"src": "/images/mw-studio-nothing-nothing-phone-3a.webp", "width": 1352, "height": 1352, "label": "White", "alt": "Nothing Phone (3a) · White में Phone का Front और Back"},
      {"src": "/images/nothing-phone-3a-official-black.png", "width": 1352, "height": 1352, "label": "Camera", "alt": "Nothing Phone (3a) · Black में Camera की झलक", "crop": {"aspectRatio": "514/419", "width": "263.03502%", "left": "-81.51751%", "top": "-48.44869%"}},
    ],
  },
  "oppo-f35-pro-5g": {
    name: "OPPO F35 Pro 5G",
    hero: {"view": 0, "from": "#FFF1DE", "to": "#F8CAAD", "x": 49, "y": 50, "size": 80, "tilt": -5},
    views: [
      {"src": "/images/oppo-f35-pro-colours-official.png", "width": 1042, "height": 720, "label": "Colours", "alt": "OPPO F35 Pro 5G · Twilight Brown, Wave Blue और Sunrise Orange में Phone का Front और Back"},
      {"src": "/images/oppo-f35-pro-colours-official.png", "width": 1042, "height": 720, "label": "Display", "alt": "OPPO F35 Pro 5G · Phone का Display", "crop": {"aspectRatio": "344/720", "width": "302.90698%", "left": "-202.90698%", "top": "0%"}},
      {"src": "/images/oppo-f35-pro-colours-official.png", "width": 1042, "height": 720, "label": "Camera", "alt": "OPPO F35 Pro 5G · Sunrise Orange में Camera की झलक", "crop": {"aspectRatio": "229/245", "width": "455.02183%", "left": "-204.80349%", "top": "0%"}},
    ],
  },
  "oppo-reno16-5g": {
    name: "OPPO Reno16 5G",
    hero: {"view": 1, "from": "#FCF4FF", "to": "#C5D8F2", "x": 50, "y": 50, "size": 85, "tilt": 6},
    views: [
      {"src": "/images/oppo-reno16-india.png", "width": 1339, "height": 720, "label": "Colours", "alt": "OPPO Reno16 5G · Stellar Purple, Twilight Violet और Starry White में Phone का Front और Back"},
      {"src": "/images/mw-studio-oppo-oppo-reno-series-2026.webp", "width": 440, "height": 440, "label": "Front और Back", "alt": "OPPO Reno16 5G · Starry White में Phone का Front और Back"},
      {"src": "/images/oppo-reno16-india.png", "width": 1339, "height": 720, "label": "Display", "alt": "OPPO Reno16 5G · Phone का Display", "crop": {"aspectRatio": "348/720", "width": "384.77011%", "left": "-200%", "top": "0%"}},
      {"src": "/images/oppo-reno16-india.png", "width": 1339, "height": 720, "label": "Camera", "alt": "OPPO Reno16 5G · Starry White में Camera की झलक", "crop": {"aspectRatio": "227/252", "width": "589.86784%", "left": "-206.60793%", "top": "0%"}},
    ],
  },
  "oppo-reno16c-5g": {
    name: "OPPO Reno16c 5G",
    hero: {"view": 1, "from": "#F7F0FF", "to": "#C5DBFA", "x": 51, "y": 50, "size": 81, "tilt": 6},
    views: [
      {"src": "/images/oppo-reno16c-india.png", "width": 1339, "height": 720, "label": "Colours", "alt": "OPPO Reno16c 5G · Stellar Purple, Twilight Violet और Starry White में Phone का Front और Back"},
      {"src": "/images/oppo-reno16c-india.png", "width": 1339, "height": 720, "label": "Back", "alt": "OPPO Reno16c 5G · Stellar Purple, Twilight Violet और Starry White में Phone के Back की झलक", "crop": {"aspectRatio": "696/720", "width": "192.38506%", "left": "0%", "top": "0%"}},
      {"src": "/images/oppo-reno16c-india.png", "width": 1339, "height": 720, "label": "Display", "alt": "OPPO Reno16c 5G · Phone का Display", "crop": {"aspectRatio": "348/720", "width": "384.77011%", "left": "-200%", "top": "0%"}},
      {"src": "/images/oppo-reno16c-india.png", "width": 1339, "height": 720, "label": "Camera", "alt": "OPPO Reno16c 5G · Starry White में Camera की झलक", "crop": {"aspectRatio": "227/252", "width": "589.86784%", "left": "-206.60793%", "top": "0%"}},
    ],
  },
  "google-pixel-10-pro": {
    name: "Google Pixel 10 Pro",
    hero: {"view": 0, "from": "#F9F6ED", "to": "#CBD6E9", "x": 50, "y": 42, "size": 95, "tilt": -7},
    views: [
      {"src": "/images/pixel-10-pro-official-moonstone.webp", "width": 608, "height": 484, "label": "Front और Back", "alt": "Google Pixel 10 Pro · Moonstone में Phone का Front और Back"},
      {"src": "/images/mw-studio-google-pixel-10-pro.webp", "width": 1472, "height": 1176, "label": "Camera Bar", "alt": "Google Pixel 10 Pro · Moonstone में Camera Bar की झलक", "crop": {"aspectRatio": "280/270", "width": "525.71429%", "left": "-152.5%", "top": "-152.59259%"}},
      {"src": "/images/mw-studio-google-pixel-10-pro.webp", "width": 1472, "height": 1176, "label": "Display", "alt": "Google Pixel 10 Pro · Moonstone में Phone का Display", "crop": {"aspectRatio": "323/741", "width": "455.72755%", "left": "-218.88545%", "top": "-57.08502%"}},
    ],
  },
  "google-pixel-10-pro-xl": {
    name: "Google Pixel 10 Pro XL",
    hero: {"view": 0, "from": "#E8EFFF", "to": "#B9CFE2", "x": 50, "y": 43, "size": 94, "tilt": 8},
    views: [
      {"src": "/images/pixel-10-pro-xl-official-moonstone.webp", "width": 608, "height": 484, "label": "Front और Back", "alt": "Google Pixel 10 Pro XL · Moonstone में Phone का Front और Back"},
      {"src": "/images/mw-studio-google-pixel-10-pro-xl.webp", "width": 1472, "height": 1176, "label": "Camera Bar", "alt": "Google Pixel 10 Pro XL · Moonstone में Camera Bar की झलक", "crop": {"aspectRatio": "295/259", "width": "498.98305%", "left": "-134.57627%", "top": "-145.17375%"}},
      {"src": "/images/mw-studio-google-pixel-10-pro-xl.webp", "width": 1472, "height": 1176, "label": "Display", "alt": "Google Pixel 10 Pro XL · Moonstone में Phone का Display", "crop": {"aspectRatio": "353/776", "width": "416.99717%", "left": "-200.28329%", "top": "-50%"}},
    ],
  },
  "google-pixel-10": {
    name: "Google Pixel 10",
    hero: {"view": 0, "from": "#F4F0FF", "to": "#B9D6FA", "x": 48, "y": 37, "size": 99, "tilt": -7},
    views: [
      {"src": "/images/mw-studio-google-pixel-10.webp", "width": 1472, "height": 1176, "label": "Front और Back", "alt": "Google Pixel 10 · Indigo में Phone का Front और Back"},
      {"src": "/images/mw-studio-google-pixel-10.webp", "width": 1472, "height": 1176, "label": "Camera Bar", "alt": "Google Pixel 10 · Indigo में Camera Bar की झलक", "crop": {"aspectRatio": "280/270", "width": "525.71429%", "left": "-152.5%", "top": "-152.59259%"}},
      {"src": "/images/mw-studio-google-pixel-10.webp", "width": 1472, "height": 1176, "label": "Display", "alt": "Google Pixel 10 · Indigo में Phone का Display", "crop": {"aspectRatio": "323/741", "width": "455.72755%", "left": "-218.88545%", "top": "-57.08502%"}},
    ],
  },
  "samsung-galaxy-a07-5g": {
    name: "Samsung Galaxy A07 5G",
    hero: {"view": 0, "from": "#F4EEFF", "to": "#D8D0FC", "x": 49, "y": 50, "size": 82, "tilt": -6},
    views: [
      {"src": "/images/samsung-galaxy-a07-india.png", "width": 330, "height": 330, "label": "Front और Back", "alt": "Samsung Galaxy A07 5G · Light Violet में Phone का Front और Back"},
      {"src": "/images/samsung-galaxy-a07-india.png", "width": 330, "height": 330, "label": "Display", "alt": "Samsung Galaxy A07 5G · Light Violet में Phone का Display", "crop": {"aspectRatio": "142/330", "width": "232.39437%", "left": "-102.11268%", "top": "0%"}},
    ],
  },
  "samsung-galaxy-a08-lte": {
    name: "Samsung Galaxy A08 LTE",
    hero: {"view": 0, "from": "#D9FAFA", "to": "#B0D0EF", "x": 51, "y": 49, "size": 80, "tilt": 6},
    views: [
      {"src": "/images/samsung-galaxy-a08-india.png", "width": 330, "height": 330, "label": "Front और Back", "alt": "Samsung Galaxy A08 LTE · Dark Blue में Phone का Front और Back"},
      {"src": "/images/samsung-galaxy-a08-india.png", "width": 330, "height": 330, "label": "Display", "alt": "Samsung Galaxy A08 LTE · Dark Blue में Phone का Display", "crop": {"aspectRatio": "152/330", "width": "217.10526%", "left": "-93.42105%", "top": "0%"}},
    ],
  },
  "samsung-galaxy-a17-5g": {
    name: "Samsung Galaxy A17 5G",
    hero: {"view": 0, "from": "#E9F4FF", "to": "#C0DBFA", "x": 49, "y": 51, "size": 82, "tilt": -7},
    views: [
      {"src": "/images/samsung-galaxy-a17-india.png", "width": 330, "height": 330, "label": "Front और Back", "alt": "Samsung Galaxy A17 5G · Black में Phone का Front और Back"},
      {"src": "/images/samsung-galaxy-a17-india.png", "width": 330, "height": 330, "label": "Display", "alt": "Samsung Galaxy A17 5G · Black में Phone का Display", "crop": {"aspectRatio": "142/330", "width": "232.39437%", "left": "-102.11268%", "top": "0%"}},
    ],
  },
  "samsung-galaxy-a27-5g": {
    name: "Samsung Galaxy A27 5G",
    hero: {"view": 0, "from": "#F4FEF5", "to": "#BDE1E0", "x": 51, "y": 51, "size": 83, "tilt": 6},
    views: [
      {"src": "/images/samsung-galaxy-a27-india.png", "width": 330, "height": 330, "label": "Front और Back", "alt": "Samsung Galaxy A27 5G · Black में Phone का Front और Back"},
      {"src": "/images/samsung-galaxy-a27-india.png", "width": 330, "height": 330, "label": "Display", "alt": "Samsung Galaxy A27 5G · Black में Phone का Display", "crop": {"aspectRatio": "142/330", "width": "232.39437%", "left": "-102.11268%", "top": "0%"}},
    ],
  },
  "samsung-galaxy-a37-5g": {
    name: "Samsung Galaxy A37 5G",
    hero: {"view": 0, "from": "#FBEBFA", "to": "#CDD5F9", "x": 50, "y": 49, "size": 80, "tilt": -8},
    views: [
      {"src": "/images/samsung-galaxy-a37-india.png", "width": 330, "height": 330, "label": "Front और Back", "alt": "Samsung Galaxy A37 5G · Awesome Charcoal में Phone का Front और Back"},
      {"src": "/images/samsung-galaxy-a37-india.png", "width": 330, "height": 330, "label": "Display", "alt": "Samsung Galaxy A37 5G · Awesome Charcoal में Phone का Display", "crop": {"aspectRatio": "152/330", "width": "217.10526%", "left": "-93.42105%", "top": "0%"}},
    ],
  },
  "samsung-galaxy-a57-5g": {
    name: "Samsung Galaxy A57 5G",
    hero: {"view": 1, "from": "#F3F8FF", "to": "#B9D8ED", "x": 50, "y": 50, "size": 82, "tilt": 8},
    views: [
      {"src": "/images/samsung-galaxy-a57-india.png", "width": 330, "height": 330, "label": "Front और Back", "alt": "Samsung Galaxy A57 5G · Awesome Icyblue में Phone का Front और Back"},
      {"src": "/images/mw-studio-samsung-galaxy-a-series-2026.webp", "width": 1600, "height": 864, "label": "Back", "alt": "Samsung Galaxy A57 5G · Awesome Icyblue में एक तरफ़ से Phone का Back", "crop": {"aspectRatio": "400/864", "width": "400%", "left": "-244%", "top": "0%"}},
      {"src": "/images/mw-studio-samsung-galaxy-a-series-2026.webp", "width": 1600, "height": 864, "label": "Camera", "alt": "Samsung Galaxy A57 5G · Awesome Icyblue में Camera की झलक", "crop": {"aspectRatio": "256/320", "width": "625%", "left": "-100%", "top": "-13.4375%"}},
      {"src": "/images/mw-studio-samsung-galaxy-a-series-2026.webp", "width": 1600, "height": 864, "label": "Display", "alt": "Samsung Galaxy A57 5G · Awesome Icyblue में Phone का Display", "crop": {"aspectRatio": "368/769", "width": "434.78261%", "left": "-139.13043%", "top": "-6.76203%"}},
    ],
  },
  "samsung-galaxy-s26-ultra": {
    name: "Samsung Galaxy S26 Ultra",
    hero: {"view": 1, "from": "#F3F1FF", "to": "#CFCBF3", "x": 48, "y": 51, "size": 80, "tilt": -6},
    views: [
      {"src": "/images/mw-studio-samsung-galaxy-s26-ultra.webp", "width": 1600, "height": 864, "label": "Front और Back", "alt": "Samsung Galaxy S26 Ultra · Cobalt Violet में Phone का Front और Back"},
      {"src": "/images/mw-studio-samsung-galaxy-s26-ultra.webp", "width": 1600, "height": 864, "label": "Back", "alt": "Samsung Galaxy S26 Ultra · Cobalt Violet में एक तरफ़ से Phone का Back", "crop": {"aspectRatio": "416/812", "width": "384.61538%", "left": "-234.61538%", "top": "-3.20197%"}},
      {"src": "/images/mw-studio-samsung-galaxy-s26-ultra.webp", "width": 1600, "height": 864, "label": "Camera", "alt": "Samsung Galaxy S26 Ultra · Cobalt Violet में Camera की झलक", "crop": {"aspectRatio": "272/363", "width": "588.23529%", "left": "-123.52941%", "top": "-14.32507%"}},
      {"src": "/images/mw-studio-samsung-galaxy-s26-ultra.webp", "width": 1600, "height": 864, "label": "Display", "alt": "Samsung Galaxy S26 Ultra · Cobalt Violet में Phone का Display", "crop": {"aspectRatio": "352/769", "width": "454.54545%", "left": "-172.72727%", "top": "-6.76203%"}},
    ],
  },
  "motorola-motorola-edge-70-max": {
    name: "Motorola edge 70 max",
    hero: {"view": 0, "from": "#FAF2EA", "to": "#CAD5D5", "x": 51, "y": 50, "size": 85, "tilt": 5},
    views: [
      {"src": "/images/motorola-edge-70-max-official.png", "width": 1000, "height": 1000, "label": "Front और Back", "alt": "Motorola edge 70 max · Phone का Front और Back"},
      {"src": "/images/motorola-edge-70-max-official.png", "width": 1000, "height": 1000, "label": "Camera", "alt": "Motorola edge 70 max · Camera की झलक", "crop": {"aspectRatio": "300/240", "width": "333.33333%", "left": "-50%", "top": "-33.33333%"}},
    ],
  },
  "motorola-motorola-razr-fold": {
    name: "Motorola razr fold",
    hero: {"view": 0, "from": "#F3F6EE", "to": "#B7D1CA", "x": 50, "y": 49, "size": 84, "tilt": -5},
    views: [
      {"src": "/images/motorola-razr-fold-official.png", "width": 1000, "height": 1000, "label": "दोनों Display", "alt": "Motorola razr fold · Phone के दोनों Display"},
      {"src": "/images/motorola-razr-fold-official.png", "width": 1000, "height": 1000, "label": "Cover Display", "alt": "Motorola razr fold · Phone का Cover Display", "crop": {"aspectRatio": "280/740", "width": "357.14286%", "left": "-196.42857%", "top": "-27.02703%"}},
    ],
  },
};
