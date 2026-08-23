const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(process.cwd(), "public", "images");

async function getPngFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await getPngFiles(fullPath)));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".png")) {
      files.push(fullPath);
    }
  }

  return files;
}

async function main() {
  const pngFiles = await getPngFiles(ROOT);

  console.log(`Found ${pngFiles.length} PNG images.`);

  for (const input of pngFiles) {
    const output = input.replace(/\.png$/i, ".webp");

    try {
      await sharp(input)
        .webp({
          quality: 82,
          effort: 6,
        })
        .toFile(output);

      const originalSize = fs.statSync(input).size;
      const newSize = fs.statSync(output).size;

      console.log(
        `${path.relative(ROOT, input)} → ${path.basename(output)} | ` +
        `${(originalSize / 1024 / 1024).toFixed(2)} MB → ` +
        `${(newSize / 1024 / 1024).toFixed(2)} MB`
      );
    } catch (error) {
      console.error(`Failed: ${input}`);
      console.error(error.message);
    }
  }

  console.log("\nConversion completed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});