const colorMap = ['', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'],
  clarityMap = ['', 'FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];

const getLine = (p1, p2) => {
    const m = (p2[1] - p1[1]) / (p2[0] - p1[0]),
        b = p1[1] - m * p1[0];
    return x => m * x + b;
}

const isInBox = (test, box) => {
    const upperBound = getLine(box[0], box[1]),
        lowerBound = getLine(box[2], box[3]);

    if (test[1] > upperBound(test[0])) {
        return false;
    }

    if (test[1] < lowerBound(test[0])) {
        return false;
    }

    return true;
}

const isPerfectCut = (table, crown, pav) => {
    if (table == 52) {
        return isInBox([crown, pav], [
            [31.5, 41.7],
            [34.5, 41.1],
            [31.5, 41.4],
            [34.5, 40.8],
        ]);
    }

    if (table == 53 || table == 54) {
        return isInBox([crown, pav], [
            [31.5, 41.7],
            [34.5, 41.1],
            [31.5, 41.4],
            [34.5, 40.7],
        ]);
    }

    if (table >= 55 && table <= 58) {
        return isInBox([crown, pav], [
            [31.5, 41.7],
            [34.5, 41.1],
            [31.5, 41.4],
            [35, 40.6],
        ]);
    }

    if (table == 60) {
        return isInBox([crown, pav], [
            [31.5, 41.7],
            [34.5, 41],
            [31.5, 41.3],
            [33.5, 41],
        ]);
    }

    if (table == 61) {
        return isInBox([crown, pav], [
            [32.5, 41.5],
            [34.5, 41],
            [32.5, 41.2],
            [33.5, 41],
        ]);
    }

    return false;
}

export {colorMap, clarityMap, isPerfectCut }