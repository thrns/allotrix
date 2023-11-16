const { getAuthClient1, getAuthClient2, getAuthClient3, getAuthClient4, getAuthClient5,
  getAuthClient1_2, getAuthClient1_3, getAuthClient1_4, getAuthClient1_5, getAuthClient1_6, getAuthClient1_7, getAuthClient1_8, getAuthClient1_9, getAuthClient1_10, getAuthClient1_11, getAuthClient1_12, getAuthClient1_13, getAuthClient1_14, getAuthClient1_15, getAuthClient1_16, getAuthClient1_17, getAuthClient1_18, getAuthClient1_19, getAuthClient1_20,
  getAuthClient2_2, getAuthClient2_3, getAuthClient2_4, getAuthClient2_5, getAuthClient2_6, getAuthClient2_7, getAuthClient2_8, getAuthClient2_9, getAuthClient2_10, getAuthClient2_11, getAuthClient2_12, getAuthClient2_13, getAuthClient2_14, getAuthClient2_15, getAuthClient2_16, getAuthClient2_17, getAuthClient2_18, getAuthClient2_19, getAuthClient2_20,
  getAuthClient3_2, getAuthClient3_3, getAuthClient3_4, getAuthClient3_5, getAuthClient3_6, getAuthClient3_7, getAuthClient3_8, getAuthClient3_9, getAuthClient3_10, getAuthClient3_11, getAuthClient3_12, getAuthClient3_13, getAuthClient3_14, getAuthClient3_15, getAuthClient3_16, getAuthClient3_17, getAuthClient3_18, getAuthClient3_19, getAuthClient3_20,
  getAuthClient4_2, getAuthClient4_3, getAuthClient4_4, getAuthClient4_5, getAuthClient4_6, getAuthClient4_7, getAuthClient4_8, getAuthClient4_9, getAuthClient4_10, getAuthClient4_11, getAuthClient4_12, getAuthClient4_13, getAuthClient4_14, getAuthClient4_15, getAuthClient4_16, getAuthClient4_17, getAuthClient4_18, getAuthClient4_19, getAuthClient4_20,
  getAuthClient5_2, getAuthClient5_3, getAuthClient5_4, getAuthClient5_5, getAuthClient5_6, getAuthClient5_7, getAuthClient5_8, getAuthClient5_9, getAuthClient5_10, getAuthClient5_11, getAuthClient5_12, getAuthClient5_13, getAuthClient5_14, getAuthClient5_15, getAuthClient5_16, getAuthClient5_17, getAuthClient5_18, getAuthClient5_19, getAuthClient5_20 
} = require("./ApiAuth");


const apis = [
  { name: 'API 1', client: getAuthClient1 },
  { name: 'API 2', client: getAuthClient2 },
  { name: 'API 3', client: getAuthClient3 },
  { name: 'API 4', client: getAuthClient4 },
  { name: 'API 5', client: getAuthClient5 },
  { name: 'API 6', client: getAuthClient1_2 },
  { name: 'API 7', client: getAuthClient1_3 },
  { name: 'API 8', client: getAuthClient1_4 },
  { name: 'API 9', client: getAuthClient1_5 },
  { name: 'API 10', client: getAuthClient1_6 },
  { name: 'API 11', client: getAuthClient1_7 },
  { name: 'API 12', client: getAuthClient1_8 },
  { name: 'API 13', client: getAuthClient1_9 },
  { name: 'API 14', client: getAuthClient1_10 },
  { name: 'API 15', client: getAuthClient1_11 },
  { name: 'API 16', client: getAuthClient1_12 },
  { name: 'API 17', client: getAuthClient1_13 },
  { name: 'API 18', client: getAuthClient1_14 },
  { name: 'API 19', client: getAuthClient1_15 },
  { name: 'API 20', client: getAuthClient1_16 },
  { name: 'API 21', client: getAuthClient1_17 },
  { name: 'API 22', client: getAuthClient1_18 },
  { name: 'API 23', client: getAuthClient1_19 },
  { name: 'API 24', client: getAuthClient1_20 },
  { name: 'API 25', client: getAuthClient2_2 },
  { name: 'API 26', client: getAuthClient2_3 },
  { name: 'API 27', client: getAuthClient2_4 },
  { name: 'API 28', client: getAuthClient2_5 },
  { name: 'API 29', client: getAuthClient2_6 },
  { name: 'API 30', client: getAuthClient2_7 },
  { name: 'API 31', client: getAuthClient2_8 },
  { name: 'API 32', client: getAuthClient2_9 },
  { name: 'API 33', client: getAuthClient2_10 },
  { name: 'API 34', client: getAuthClient2_11 },
  { name: 'API 35', client: getAuthClient2_12 },
  { name: 'API 36', client: getAuthClient2_13 },
  { name: 'API 37', client: getAuthClient2_14 },
  { name: 'API 38', client: getAuthClient2_15 },
  { name: 'API 39', client: getAuthClient2_16 },
  { name: 'API 40', client: getAuthClient2_17 },
  { name: 'API 41', client: getAuthClient2_18 },
  { name: 'API 42', client: getAuthClient2_19 },
  { name: 'API 43', client: getAuthClient2_20 },
  { name: 'API 44', client: getAuthClient3_2 },
  { name: 'API 45', client: getAuthClient3_3 },
  { name: 'API 46', client: getAuthClient3_4 },
  { name: 'API 47', client: getAuthClient3_5 },
  { name: 'API 48', client: getAuthClient3_6 },
  { name: 'API 49', client: getAuthClient3_7 },
  { name: 'API 50', client: getAuthClient3_8 },
  { name: 'API 51', client: getAuthClient3_9 },
  { name: 'API 52', client: getAuthClient3_10 },
  { name: 'API 53', client: getAuthClient3_11 },
  { name: 'API 54', client: getAuthClient3_12 },
  { name: 'API 55', client: getAuthClient3_13 },
  { name: 'API 56', client: getAuthClient3_14 },
  { name: 'API 57', client: getAuthClient3_15 },
  { name: 'API 58', client: getAuthClient3_16 },
  { name: 'API 59', client: getAuthClient3_17 },
  { name: 'API 60', client: getAuthClient3_18 },
  { name: 'API 61', client: getAuthClient3_19 },
  { name: 'API 62', client: getAuthClient3_20 },
  { name: 'API 63', client: getAuthClient4_2 },
  { name: 'API 64', client: getAuthClient4_3 },
  { name: 'API 65', client: getAuthClient4_4 },
  { name: 'API 66', client: getAuthClient4_5 },
  { name: 'API 67', client: getAuthClient4_6 },
  { name: 'API 68', client: getAuthClient4_7 },
  { name: 'API 69', client: getAuthClient4_8 },
  { name: 'API 70', client: getAuthClient4_9 },
  { name: 'API 71', client: getAuthClient4_10 },
  { name: 'API 72', client: getAuthClient4_11 },
  { name: 'API 73', client: getAuthClient4_12 },
  { name: 'API 74', client: getAuthClient4_13 },
  { name: 'API 75', client: getAuthClient4_14 },
  { name: 'API 76', client: getAuthClient4_15 },
  { name: 'API 77', client: getAuthClient4_16 },
  { name: 'API 78', client: getAuthClient4_17 },
  { name: 'API 79', client: getAuthClient4_18 },
  { name: 'API 80', client: getAuthClient4_19 },
  { name: 'API 81', client: getAuthClient4_20 },
  { name: 'API 82', client: getAuthClient5_2 },
  { name: 'API 83', client: getAuthClient5_3 },
  { name: 'API 84', client: getAuthClient5_4 },
  { name: 'API 85', client: getAuthClient5_5 },
  { name: 'API 86', client: getAuthClient5_6 },
  { name: 'API 87', client: getAuthClient5_7 },
  { name: 'API 88', client: getAuthClient5_8 },
  { name: 'API 89', client: getAuthClient5_9 },
  { name: 'API 90', client: getAuthClient5_10 },
  { name: 'API 91', client: getAuthClient5_11 },
  { name: 'API 92', client: getAuthClient5_12 },
  { name: 'API 93', client: getAuthClient5_13 },
  { name: 'API 94', client: getAuthClient5_14 },
  { name: 'API 95', client: getAuthClient5_15 },
  { name: 'API 96', client: getAuthClient5_16 },
  { name: 'API 97', client: getAuthClient5_17 },
  { name: 'API 98', client: getAuthClient5_18 },
  { name: 'API 99', client: getAuthClient5_19 },
  { name: 'API 100', client: getAuthClient5_20 }
];


function getRandomRange() {
  const min = Math.floor(Math.random() * apis.length);
  const max = Math.floor(Math.random() * (apis.length - min)) + min + 1;
  return [min, max];
}

function assignApi() {
  const [min, max] = getRandomRange();
  const rangeApis = apis.slice(min, max);
  const randomIndex = Math.floor(Math.random() * rangeApis.length);
  const api = rangeApis[randomIndex];
  console.log(`Assigned API: ${api.name} from range [${min + 1}, ${max}]`);
  return api;
}

module.exports = {
  assignApi
};
