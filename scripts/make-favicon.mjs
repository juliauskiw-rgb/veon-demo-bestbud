// Favicon from the client logo (content/client-images/logo.png): the roof mark on the header green.
import sharp from "sharp";
const crop = await sharp("../content/client-images/logo.png").extract({ left: 40, top: 0, width: 201, height: 40 }).resize(156).png().toBuffer();
const { height } = await sharp(crop).metadata();
for (const size of [180, 48, 32]) {
  const tile = await sharp({ create: { width: 180, height: 180, channels: 4, background: "#24453A" } })
    .composite([{ input: crop, left: 12, top: Math.round((180 - height) / 2) }]).png().toBuffer();
  await sharp(tile).resize(size).png().toFile(size === 180 ? "public/apple-touch-icon.png" : `public/favicon-${size}.png`);
}
