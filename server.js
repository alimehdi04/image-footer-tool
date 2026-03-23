const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use('/output', express.static('output'));

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.fields([
    { name: 'image' },
    { name: 'logo' }
]), async (req, res) => {

    const imagePath = req.files.image[0].path;
    const logoPath = req.files.logo[0].path;

    const outputPath = `output/output-${Date.now()}.png`;

    const footerHeight = 120;

    const metadata = await sharp(imagePath).metadata();

    const newHeight = metadata.height + footerHeight;

    const logoBuffer = await sharp(logoPath)
        .resize(100)
        .toBuffer();

    await sharp(imagePath)
        .extend({
            bottom: footerHeight,
            background: { r: 255, g: 255, b: 255 }
        })
        .composite([{
            input: logoBuffer,
            top: newHeight - footerHeight + 10,
            left: metadata.width - 110
        }])
        .toFile(outputPath);

    res.json({
        url: `http://localhost:3000/${outputPath}`
    });
});

app.listen(3000, () => console.log("Server running on 3000"));