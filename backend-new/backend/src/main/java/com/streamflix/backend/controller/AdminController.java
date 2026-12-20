
package com.streamflix.backend.controller;

import com.streamflix.backend.entity.Movie;
import com.streamflix.backend.repository.MovieRepository;
import com.streamflix.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final MovieRepository movieRepository;
    private final UserRepository userRepository;

    public AdminController(
            MovieRepository movieRepository,
            UserRepository userRepository) {
        this.movieRepository = movieRepository;
        this.userRepository = userRepository;
    }

    // Check whether the logged-in user is ADMIN
    private boolean isAdmin(Long userId) {
        if (userId == null) {
            return false;
        }

        return userRepository.findById(userId)
                .map(user -> "ADMIN".equals(user.getRole()))
                .orElse(false);
    }

    // Dashboard statistics
    @GetMapping("/dashboard/{userId}")
    public ResponseEntity<?> dashboard(@PathVariable Long userId) {

        if (!isAdmin(userId)) {
            return ResponseEntity.status(403)
                    .body("Access denied. Admin only.");
        }

        return ResponseEntity.ok(
                java.util.Map.of(
                        "totalMovies", movieRepository.count(),
                        "totalUsers", userRepository.count()));
    }

    // Get all movies
    @GetMapping("/movies/{userId}")
    public ResponseEntity<?> getMovies(@PathVariable Long userId) {

        if (!isAdmin(userId)) {
            return ResponseEntity.status(403)
                    .body("Access denied. Admin only.");
        }

        List<Movie> movies = movieRepository.findAll();
        return ResponseEntity.ok(movies);
    }

    // Add movie
    @PostMapping("/movies/{userId}")
    public ResponseEntity<?> addMovie(
            @PathVariable Long userId,
            @RequestBody Movie movie) {

        if (!isAdmin(userId)) {
            return ResponseEntity.status(403)
                    .body("Access denied. Admin only.");
        }

        if (movie.getTitle() == null ||
                movie.getTitle().isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Movie title is required.");
        }

        movie.setId(null);

        return ResponseEntity.ok(movieRepository.save(movie));
    }

    // Update movie
    @PutMapping("/movies/{userId}/{movieId}")
    public ResponseEntity<?> updateMovie(
            @PathVariable Long userId,
            @PathVariable Long movieId,
            @RequestBody Movie updatedMovie) {

        if (!isAdmin(userId)) {
            return ResponseEntity.status(403)
                    .body("Access denied. Admin only.");
        }

        Movie movie = movieRepository.findById(movieId)
                .orElse(null);

        if (movie == null) {
            return ResponseEntity.notFound().build();
        }

        if (updatedMovie.getTitle() == null ||
                updatedMovie.getTitle().isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Movie title is required.");
        }

        movie.setTitle(updatedMovie.getTitle());
        movie.setCategory(updatedMovie.getCategory());
        movie.setYear(updatedMovie.getYear());
        movie.setImage(updatedMovie.getImage());
        movie.setDescription(updatedMovie.getDescription());
        movie.setRecent(updatedMovie.isRecent());

        return ResponseEntity.ok(movieRepository.save(movie));
    }

    // Delete movie
    @DeleteMapping("/movies/{userId}/{movieId}")
    public ResponseEntity<?> deleteMovie(
            @PathVariable Long userId,
            @PathVariable Long movieId) {

        if (!isAdmin(userId)) {
            return ResponseEntity.status(403)
                    .body("Access denied. Admin only.");
        }

        if (!movieRepository.existsById(movieId)) {
            return ResponseEntity.notFound().build();
        }

        movieRepository.deleteById(movieId);

        return ResponseEntity.ok("Movie deleted successfully.");
    }
}
