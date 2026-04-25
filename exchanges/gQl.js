import { isPerfectCut } from "../3cs.js";

const gQlGetDiamonds = async (url, baseUrl) => {
    const matches = [];

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Referer': 'https://www.jamesallen.com/loose-diamonds/all-diamonds/?CaratFrom=2.25&PriceTo=34000&Polish=EX&Symmetry=EX&Lab=GIA&Flour=Medium',
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        },
        body: JSON.stringify({
            "query": `query ($currency: currencies, $isOnSale: Boolean, $sort: sortBy, $lab: [Int] , $price: intRange, $page: pager, $depth: floatRange, $carat: floatRange, $tableSize: floatRange, $color: intRange, $cut: intRange, $shapeID: [Int], $clarity: intRange, $shippingDays: Int, $isExpressShipping: Boolean, $addBannerPlaceholder: Boolean, $colorIntensityID: [Int]
    $isFancy: Boolean, $isLabDiamond: Boolean, $polish: [Int], $symmetry: [Int], $flour: [Int], $fancyColorID: Int, $supplierID: Int) {
    searchByIDs(currency : $currency ,lab: $lab ,isOnSale: $isOnSale, sort: $sort, price: $price, page: $page, depth: $depth, carat: $carat, tableSize: $tableSize, color: $color, cut: $cut, shapeID: $shapeID, clarity: $clarity, shippingDays: $shippingDays, isExpressShipping: $isExpressShipping, addBannerPlaceholder: $addBannerPlaceholder, colorIntensityID: $colorIntensityID, isFancy: $isFancy, isLabDiamond: $isLabDiamond, polish: $polish, symmetry:$symmetry, flour: $flour, fancyColorID: $fancyColorID, supplierID: $supplierID) {
      hits
      pageNumber
      numberOfPages
      total
      items {
        
    productID
    sku
    productType
    generalType
    isExpressShipping
    galleryUrl
    title
    description
    itemID
    sku
    categories
    shippingDate
    shippingDates{
    shippingDate {
      date
      byValentines
      byNewYears
      byXmas
      byMothersDay
      isFastShipping
    } invShippingDate {
      date
      byValentines
      byNewYears
      byXmas
      byMothersDay
      isFastShipping
    }}
    isFirmShipping
    price
    originalPrice
    salePrice
    url
    metaTitle
    metaDescription
    targetSite
    status {
      id
      name
    }
    jewel {
      ViewMode
      isOnStore
      noSale      
      disclaimer {
        name
      }
      twinMatchedProductID
      isBab
      babProps {
        productID
      }
      matchingItems{
        title
        url
        relationTypeID
        product {
          media {
            gallery
          }
        }
      }
      allMedia {
        shape
        isDefaultShape
        orbitvu{
          ratio100{
            image{stage}
            video{stage}
          }
        }
        lifeStyleV4{
          ratio100{
            image{
              stage
              thumb
              gallery
            }
            video{stage}
          }
          ratio125{
            image{
              stage
              thumb
              gallery
            }
          }
        }
        main {
          stageDisplayType
          stage
          stageSet
          galleryDisplayType
          gallery
          gallerySet
          cart
          thumb
        }
       sold {
         title
         carat
         stage
         stageSet
         thumb
        }
      }
      stones {
        stoneType
        quantity
        clarity
        placement
        shape
        totalCarat
        color
        measurements(measurements:true)
        enhancementTypeID
        enhancementTypeName
        settingTypeID
        settingTypeName
      }
      width
      length
      metal {
        type
        backingTypeID
        chainTypeID
        claspTypeID
        backingTypeName
        chainTypeName
        chainLength
        claspTypeName
      }
      groups {
        metal {
          metalID
          type
          price
          salePrice
          productID
          product {
            productID
            productType
            generalType
            categories
            title
            sku
            status {
              id
              name
            }
            shippingDate
            price
            salePrice
            url
            metaTitle
            metaDescription
          }
        }
        carat {
          carat
        }
        quality {
          productID
        }
        ringSize {
          ringSize
        }
        gemstone {
          productID
        }
        pearl {
          Measurements
        }
      }
      indexed
      isDYO
      modelSku
      stoneRange {
        minCarat
        maxCarat
      }
      ringSize {
        min
        max
        step
        defaultSize
      }
      isCenterRequired
    }
    media {
      thumb
      hearts
      arrows
      gallery
      gallerySet
      galleryDisplayType
      stageDisplayType
      segomaPhotoID
      tab
      stage
      stageSet
      supperZoom
      supperZoomSet
      sideView
      cert
      cert2
      cart
    }
    stone {
      certNumber
      simpleColor
      species
      variety
      treatment
      ratio
      isTrueHearts
      isGemstonePair
      fancyColorOvertone
      measurements
      measureLength
      measureWidth
      measureDepth
      isLabDiamond
      isArgyle
      carat
      culet {
        id
        name
      }
      girdle
      shape {
        id
        name
      }
      color {
        id
        name
        isFancy
      }
      cut {
        id
        name
      }
      clarity {
        id
        name
      }
      lab {
        id
        name
      }
      lab2 {
        id
        name
      }
      flour {
        id
        name
        fullName
      }
      symmetry {
        id
        name
        fullName
      }
      polish {
        id
        name
        fullName
      }
      colorIntensity {
        id
        name
      }
      depth
      tableSize
      crownAngle
      pavilionAngle    }
    
      }
    }
  }
  `,
            "variables": {
                "price": {
                    "from": 200,
                    "to": 35000
                },
                "lab": [
                    2
                ],
                "page": {
                    "count": 3,
                    "size": 23,
                    "number": 1
                },
                "depth": {
                    "from": 46,
                    "to": 78
                },
                "carat": {
                    "from": 2.25,
                    "to": 30
                },
                "tableSize": {
                    "from": 50,
                    "to": 80
                },
                "color": {
                    "from": 1,
                    "to": 5
                },
                "cut": {
                    "from": 0,
                    "to": 1
                },
                "shapeID": [
                    1
                ],
                "clarity": {
                    "from": 1,
                    "to": 6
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
            }
        })
    }),
    result = await response.json();
    const diamonds = result['data']['searchByIDs']['items'];

    for (const group of diamonds) {
        for (const diamond of group) {
            if (!diamond.stone['tableSize'] || !diamond.stone['crownAngle'] || !diamond.stone['pavilionAngle']) {
                continue;
            }

            if (isPerfectCut(diamond.stone['tableSize'], diamond.stone['crownAngle'], diamond.stone['pavilionAngle'])) {
                matches.push({
                    carat: diamond.stone.carat,
                    color: diamond.stone.color.name,
                    clarity: diamond.stone.clarity.name,
                    price: diamond.price,
                    url: `${baseUrl}/${diamond.url}`,
                });
            }
        }
    }

    return matches;
}

export { gQlGetDiamonds }

export default gQlGetDiamonds;