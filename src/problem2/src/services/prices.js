import mockPrices from '@/constant/prices.json';

export async function getTokenPricesService() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(mockPrices);
      } catch (error) {
        console.error('Mock API error:', error);
        reject(error);
      }
    }, 2000);
  });
}

export async function swapTokenPricesService() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve({ code: 200 });
      } catch (error) {
        console.error('Mock API error:', error);
        reject(error);
      }
    }, 2000);
  });
}

export async function getTokenPriceService(amount, fToken, tToken) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (!amount || amount <= 0) return resolve(0);

        const priceMap = mockPrices.reduce((acc, current) => {
          const existing = acc[current.currency];
          if (!existing || new Date(current.date) > new Date(existing.date)) {
            acc[current.currency] = current.price;
          }
          return acc;
        }, {});

        const fromPrice = priceMap[fToken];
        const toPrice = priceMap[tToken];

        if (fromPrice === undefined || toPrice === undefined) {
          throw new Error(
            `Price not found for ${!fromPrice ? fToken : tToken}`,
          );
        }
        const rawResult = (amount * fromPrice) / toPrice;

        const finalResult = Math.floor(rawResult * 100) / 100;

        resolve(finalResult);
      } catch (error) {
        reject(error);
      }
    }, 2000);
  });
}
