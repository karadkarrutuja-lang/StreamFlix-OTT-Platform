
package com.streamflix.backend.controller;

import com.streamflix.backend.entity.MyListItem;
import com.streamflix.backend.repository.MyListRepository;
import com.streamflix.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.transaction.annotation.Transactional;

@RestController
@RequestMapping("/api/my-list")
@CrossOrigin(origins = "http://localhost:5173")
public class MyListController {

    private final MyListRepository myListRepository;
    private final UserRepository userRepository;

    public MyListController(
            MyListRepository myListRepository,
            UserRepository userRepository) {
        this.myListRepository = myListRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getMyList(@PathVariable Long userId) {
        if (!userRepository.existsById(userId)) {
            return ResponseEntity.badRequest().body("User not found.");
        }

        List<MyListItem> list = myListRepository.findByUserId(userId);
        return ResponseEntity.ok(list);
    }

    @PostMapping("/{userId}")
    public ResponseEntity<?> addToMyList(
            @PathVariable Long userId,
            @RequestBody MyListItem item) {

        if (!userRepository.existsById(userId)) {
            return ResponseEntity.badRequest().body("User not found.");
        }

        if (item.getMovieId() == null ||
                item.getMovieId().isBlank() ||
                item.getTitle() == null ||
                item.getTitle().isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Movie ID and title are required.");
        }

        var existing = myListRepository.findByUserIdAndMovieId(
                userId, item.getMovieId());

        if (existing.isPresent()) {
            return ResponseEntity.ok(existing.get());
        }

        item.setId(null);
        item.setUserId(userId);

        MyListItem savedItem = myListRepository.save(item);
        return ResponseEntity.ok(savedItem);
    }

    @DeleteMapping("/{userId}/{movieId}")
    @Transactional
    public ResponseEntity<?> removeFromMyList(
            @PathVariable Long userId,
            @PathVariable String movieId) {

        if (!userRepository.existsById(userId)) {
            return ResponseEntity.badRequest().body("User not found.");
        }

        myListRepository.deleteByUserIdAndMovieId(userId, movieId);

        return ResponseEntity.ok("Movie removed from My List.");
    }
}
