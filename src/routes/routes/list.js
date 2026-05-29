import { getAllRoutes, getListOfRegions, getListOfSeasons } from '../../models/model.js';

export default async (req, res) => {
    const selectedRegion = req.query.region ? req.query.region.toLowerCase() : '';
    const selectedSeason = req.query.season ? req.query.season.toLowerCase() : '';
    const regions = await getListOfRegions();
    let routes = await getAllRoutes();
    const seasons = await getListOfSeasons();

    if (selectedRegion && selectedRegion !== 'all') {
        routes = routes.filter((route) => route.region.toLowerCase() == selectedRegion);
    }

    if (selectedSeason && selectedSeason !== 'all') {
        routes = routes.filter((route) => route.bestSeason.toLowerCase() == selectedSeason);
    }

    res.render('routes/list', { 
        title: 'Scenic Train Routes',
        regions,
        routes,
        seasons,
        query: {
            region: selectedRegion,
            season: selectedSeason
        }
    });
};