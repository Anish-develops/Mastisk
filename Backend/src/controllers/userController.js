// Sample user controller
class UserController {
    // Get all users
    getAllUsers = async (req, res) => {
        try {
            // Placeholder for actual DB query
            const users = [
                { id: 1, name: "User One", email: "user1@example.com" },
                { id: 2, name: "User Two", email: "user2@example.com" },
            ];

            return res.status(200).json({
                status: "success",
                data: {
                    users,
                },
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: error.message,
            });
        }
    };

    // Get single user
    getUserById = async (req, res) => {
        try {
            const { id } = req.params;

            // Placeholder for actual DB query
            const user = {
                id: parseInt(id),
                name: `User ${id}`,
                email: `user${id}@example.com`,
            };

            return res.status(200).json({
                status: "success",
                data: {
                    user,
                },
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: error.message,
            });
        }
    };
}

export default new UserController();
