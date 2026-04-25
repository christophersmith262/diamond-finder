The main purpose of this script is to screen diamonds based on the cut by implementing a check that
returned diamonds are in an ideal range based on https://www.diamondscreener.com/cut-estimator/.

From there you can add filters on clarity and color (which you don't really need a script to filter on).
From there this will return 

1. Go to https://www.rarecarat.com/diamond-search and start a search session.
2. Configure your search parameters (eg. round, natural, GIA, etc.) and copy the search id from the url: https://www.rarecarat.com/diamond-search/{search_id}.
3. Put your search id into index.js in the `rarecaratSearchId` variable.
4. Change any configuration you want in the gQl.js search parameters in this section (or just leave them as is).
```
            "variables": {
                "price": {
                    "from": 200,
                    "to": 35000        // limits to $35,000
                },
                "lab": [
                    2                  // Asks for natural diamonds
                ],
                "page": {
                    "count": 3,
                    "size": 23,
                    "number": 1
                },
                "depth": {
                    "from": 46,       // leave this, the isPerfectCut function will filter this.
                    "to": 78
                },
                "carat": {
                    "from": 2.25,          // only show diamonds above 2.25 carats
                    "to": 30
                },
                "tableSize": {
                    "from": 50,        // leave this, the isPerfectCut function will filter this.
                    "to": 80
                },
                "color": {
                    "from": 1,         // Mess with this to expand the color range
                    "to": 5
                },
                "cut": {
                    "from": 0,
                    "to": 1
                },
                "shapeID": [
                    1                  // Round -- if you want other shapes you might need to mess with this and see what you get back.
                ],
                "clarity": {
                    "from": 1,
                    "to": 6            //  Mess with this to expand the clarity range.
                },
                "shippingDays": 999,
                "polish": [
                    2
                ],
                "symmetry": [
                    2
                ],
                "flour": [
                    5
                ],
                "currency": "USD",
                "addBannerPlaceholder": true
```
5. Edit index.js nar line 16 to add any additional price filters you want.
6. Run `node index.js` to run the scraper and see results.
