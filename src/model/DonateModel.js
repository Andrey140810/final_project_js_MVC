export function createDonateModel() {
  let donates = [];
  let total = 0;

  return {
    getState() {
      return {
        donates: [...donates],
        total,
      };
    },

    addDonate(amount) {
      const value = parseFloat(amount);
      if (isNaN(value) || !Number.isInteger(value) || value < 1 || value > 100)
        return false;

      const id = Date.now();
      const date = new Date();
      const donate = { id, amount, date };

      donates.push(donate);
      total += value;

      return {
        success: true,
        donate,
      };
    },

    removeDonate(id) {
      const donateDeleteItem = donates.find((item) => id === item.id);
      if (!donateDeleteItem) return false;
      donates = donates.filter((item) => item.id !== id);
      total -= donateDeleteItem.amount;

      return {
        success: true,
        amount: donateDeleteItem.amount,
      };
    },
  };
}
