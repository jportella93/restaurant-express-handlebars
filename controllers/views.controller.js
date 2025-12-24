exports.getHome = (req, res) => {
  // Serves the body of the page ("home.handlebars") inside the layout ("main.handlebars")
  res.render('home');
};
