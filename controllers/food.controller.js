const { getFoodByName } = require('../models/food.model');

exports.getFood = (req, res) => {
  const { foodName } = req.params;
  const foodData = getFoodByName(foodName);
  if (!foodData) {
    return res.status(404).render('404', {
      title: 'Food not found',
      message: `We don't have "${foodName}" on the menu.`,
    });
  }

  return res.render('food', { foodData, foodName });
};
