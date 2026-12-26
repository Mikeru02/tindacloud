export default function authorization(req, res, next) {
    const apikey = req.headers.apikey;
    if (!apikey || (apikey && apikey !== process.env.API_KEY)) {
        res.status(401).json({
            'success': false,
            'message': 'Unauthorized',
        });
        return;
        }
    next();
}