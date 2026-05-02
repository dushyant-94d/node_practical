import express from "express";

import {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
  getTopRatedMovies
} from "../controllers/movies.controller.js";


const router = express.Router();

router.post("/", createMovie);

router.get("/", getAllMovies);

// Important: keep this route before /:id
router.get("/top-rated", getTopRatedMovies);

router.get("/:id", getMovieById);

router.put("/:id", updateMovie);

router.delete("/:id", deleteMovie);

export default router;