
import express from 'express';
import User from '../Models/UserModel.js';

const router = express.Router();

// POST - Create User
router.post('/add', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.status(201).json({
            message: 'User created successfully',
            data: user
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Fetch All Users
router.get('/', async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Delete User
router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
