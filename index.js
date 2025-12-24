const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const router = require('./router');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.engine('handlebars', exphbs());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(router);

// Fallback 404 for any unhandled routes
app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page not found',
    message: 'That page does not exist.',
  });
});

// Generic error handler (must be last)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    title: 'Server error',
    message: 'Something went wrong. Please try again.',
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
