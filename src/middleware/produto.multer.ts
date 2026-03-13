import multer from "multer"
import path from "path"
import crypto from 'crypto';
import fs from 'fs'

const baseUploadDir = path.resolve(process.cwd(), 'uploads') //Monta um caminho diretamente para a parta upload.
const verificaDir = (dir: any) => {
    if (!fs.existsSync(dir)) { //Se ele não existir a gente cria
        fs.mkdirSync(dir, { recursive: true });
    };
};

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },

    filename: (req, file, cb) => {
            const hash = crypto.randomBytes(12).toString('hex');
            cb(null, `${hash}-${file.originalname}`)
    }

})

export const upload = multer({ storage })
