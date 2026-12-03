import express from 'express';
import User from '../models/UserModel.js';
import checkRole from '../middlewares/checkRole.js';
import upload from '../middlewares/upload.js';
import cloudinary from '../config/cloudinary.js';

const router = express.Router();

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { resource_type: 'image' },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        imageUrl: result.secure_url,
                        imagePublicId: result.public_id,
                    });
                }
            }
        );
        stream.end(fileBuffer);
    });
};

// CREATE - POST
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const user = new User(req.body);

        if (req.file) {
            Object.assign(user, await uploadToCloudinary(req.file.buffer));
        }

        await user.save();

        res.status(201).json({
            message: "User member added successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// READ ALL - GET
router.get("/", async (req, res) => {
    try {
        const user = await User.find();

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// READ BY ID - GET
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User member not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE - PUT
router.put("/:id", upload.single("image"), async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User member not found"
            });
        }

        Object.assign(user, req.body);
        if (req.file) {
            Object.assign(user, await uploadToCloudinary(req.file.buffer));
        }

        await user.save();

        res.status(200).json({
            message: "Updated successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE - DELETE
router.delete("/:id", checkRole, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User member not found"
            });
        }

        res.status(200).json({
            message: "Deleted successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export default router;