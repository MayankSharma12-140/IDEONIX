
export const getHealth = (req, res) => {
    res.status(200).json({
        success: true,
        application: "IDEONIX",
        message: "Backend server is running",
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    });
};
