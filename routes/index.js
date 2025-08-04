var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('layout', { title: 'CAMS | HOME' });
});

router.get('/gallery', function(req, res, next){
  res.render('gallery', { title: 'CAMS | GALLERY'})
})

// router.get('/about', function(req, res, next){
//   res.render('about', { title: 'CAMS | ABOUT'})
// })

router.get('/about', function(req, res, next){
  res.render('maintainance', { title: 'CAMS | ABOUT'})
})

router.get('/contact', function(req, res, next){
  res.render('contact', { title: 'CAMS | CONTACT'})
})

router.get('/history', function(req, res, next){
  res.render('history', { title: 'CAMS | HISTORY'})
})

router.get('/news_event', function(req, res, next){
  res.render('news', { title: 'CAMS | NEWS'})
})

router.get('/curriculum', function(req, res, next){
  res.render('curriculum', { title: 'CAMS | CURRICULUM'})
})

router.get('/jobs', function(req, res, next){
  res.render('tenders', { title: 'CAMS | JOBS'})
})
router.get('/fee', function(req, res, next){
  res.render('fee', {title: 'CAMS | FEE'})
})

//POST COMMENT
router.get("/cams_admin", function (req, res, next) {
  res.render("admin_panel", {
    title: "CAMS COMMENT",
  });
});

router.post("/post_comments", function (req, res, next) {
  var name = req.body.title;
  var comment = req.body.newstext;

  sequelize.sync().then(function () {
    return db.comment
      .create({
        name: name,
        comments: comment
      })
      .then(function (data) {
        if (data) {
          //console.log(data);
          res.redirect("/cams_admin");
        } else {
          res.sendStatus(404);
        }
      });
  });
});


router.get('/list-comments', function (req, res, next) {
  sequelize.sync().then(function () {
    return db.comment
      .findAll({
        limit: 3
      }).then(function (data) {
        if (data) {
          res.render('comments', {
            comments: data
          })
        } else {
          res.sendStatus(404)
        }
      })
  })

})

module.exports = router;
