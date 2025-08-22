const multer = require("multer");
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const url = req.originalUrl;
        let folderName = '';
        if (url.includes('companies')) {
            folderName = "company/cover-image";
        } else if (url.includes('/issues')) {
            folderName = "issue/";
        }
        cb(null, path.join(__dirname, '../uploads', folderName));
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

exports.upload = multer({
    storage: storage
});