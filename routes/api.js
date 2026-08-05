const express = require('express');
const router = express.Router();

const komikController = require('../controller/komikController');
const userController = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");
const genreController = require("../controller/genreController");

router.post("/register", userController.register);
router.post("/login", userController.login);

//public
router.get("/Komik", komikController.getAllKomik);
router.get("/Komik/:id", komikController.getKomikById);
router.get("/genre", genreController.getAllGenre);
router.get("/genre/:id", genreController.getGenreById);

//protected
router.post("/Komik", authMiddleware, komikController.createKomik);
router.put("/Komik/:id", authMiddleware, komikController.updateKomik);
router.delete("/Komik/:id", authMiddleware, komikController.deleteKomik);
router.post("/genre", authMiddleware, genreController.createGenre);
router.put("/genre/:id", authMiddleware, genreController.updateGenre);
router.delete("/genre/:id", authMiddleware, genreController.deleteGenre);
module.exports = router;