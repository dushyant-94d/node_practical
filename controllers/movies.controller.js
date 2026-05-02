import Movie from "../models/movies.model.js";

// POST /movies
export const createMovie = async (req, res) => {
  try {
    const { title, director, rating } = req.body;

    if (!title || !director || rating === undefined) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const movie = await Movie.create({
      title,
      director,
      rating
    });

    res.status(201).json({
      success: true,
      message: "Movie created successfully",
      data: movie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET /movies
export const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();

    res.status(200).json({
      success: true,
      count: movies.length,
      data: movies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET /movies/top-rated
export const getTopRatedMovies = async (req, res) => {
  try {
    const movies = await Movie.find({ rating: { $gt: 8 } });

    res.status(200).json({
      success: true,
      count: movies.length,
      data: movies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET /movies/:id
export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      data: movie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid movie ID"
    });
  }
};

// PUT /movies/:id
export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      data: movie
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE /movies/:id
export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid movie ID"
    });
  }
};