const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: undefined,
  api_key: undefined,
  api_secret: undefined,
});

const base64Image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

async function testUpload() {
  try {
    console.log("Attempting upload...");
    const res = await cloudinary.uploader.upload(base64Image, { folder: "test" });
    console.log("Success:", res.secure_url);
  } catch (err) {
    console.error("Error:", err);
  }
}

testUpload();
