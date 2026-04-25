import rcGetDiamonds from "./exchanges/rarecarat.js";
import gQlGetDiamonds from "./exchanges/gQl.js";

const rarecaratSearchId = 'dfe49ba7-b39c-45a3-8efa-117284825dfa';

(async () => {

    const promises = [];
    promises.push(rcGetDiamonds(rarecaratSearchId));
    promises.push(gQlGetDiamonds("https://www.jamesallen.com/service-api/ja-product-api/diamond/v/2/", "https://jamesallen.com"))
    promises.push(gQlGetDiamonds("https://www.bluenile.com/service-api/bn-product-api/diamond/v/2/", "https://bluenile.com"))

    const diamonds = (await Promise.all(promises)).flat(1);

    diamonds.sort((a, b) => a.price - b.price)
        //.filter(diamond => diamond.price < 30000)
        //.filter(diamond => diamond.clarity != 'VS2')
        //.filter(diamond => diamond.color != 'H')
        .forEach(diamond => {
            console.log(diamond.carat, diamond.color, diamond.clarity, diamond.price, diamond.url)
        })
})();
