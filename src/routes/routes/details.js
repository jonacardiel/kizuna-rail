import { getCompleteRouteDetails } from '../../models/model.js';

export default async (req, res, next) => {
    const { routeId } = req.params;
    const details = await getCompleteRouteDetails(routeId);

    if (!details) {
        const err = new Error('Route Not Found');
        err.status = 404;
        return next(err);
    }

    res.render('routes/details', { 
        title: 'Route Details',
        details
    });
};