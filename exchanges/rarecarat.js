import { clarityMap, colorMap, isPerfectCut } from "../3cs.js";

const rcGetDiamond = async (id) => {
    const response = await fetch(`https://webapi.rarecarat.com/diamonds/${id}?embed=retailer,retailer.ratings,retailer.features,retailer.facts,retailer.appraisals,description,retailer.defaultManufacturer&diamondId=109906227&onlineRetailers=&localRetailers=&postalCode=`,
            {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
                }
            }
        ),
        result = await response.json(),
        matches = [];

    if (isPerfectCut(result['tableWidthPercentage'], result['crownAngle'], result['pavilionAngle'])) {
        matches.push({
            carat: result['carat'],
            color: colorMap[result['color']],
            clarity: clarityMap[result['clarity']],
            price: result['price'],
            url: `https://rarecarat.com/diamond/${result['id']}`
        });
    }

    return matches;
}

const rcGetDiamonds = async (searchId) => {
    const response = await fetch(`https://webapi.rarecarat.com/diamonds?searchId=${searchId}`),
        result = await response.json(),
        diamonds = result['diamonds'];

    let matches = [];
    for (const diamond of diamonds) {
        if (!diamond.images && !diamond.videos) {
            continue;
        }
        matches = matches.concat(await rcGetDiamond(diamond.id));
    }

    return matches;
}

export { rcGetDiamond, rcGetDiamonds }

export default rcGetDiamonds;