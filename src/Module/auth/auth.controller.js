const authService = require("./auth.service");

const {
    registerSchema,
    loginSchema
} = require("./auth.validation");

const register = async (req, res) => {
    try {

        const { error } =
            registerSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message:
                    error.details[0].message
            });
        }

        const result =
            await authService.registerUser(
                req.body
            );

        res.status(201).json({
            success: true,
            data: result
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

const login = async (req, res) => {
    try {

        const { error } =
            loginSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message:
                    error.details[0].message
            });
        }

        const result =
            await authService.loginUser(
                req.body.email,
                req.body.password
            );

        res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {

        res.status(401).json({
            success: false,
            message: error.message
        });

    }
};

const setPassword = async (
    req,
    res
) => {
    try {

        const result =
            await authService.setPassword(
                req.user.userId,
                req.body.password
            );

        res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    register,
    login,
    setPassword
};