
package com.streamflix.backend.repository;

import com.streamflix.backend.entity.MyListItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MyListRepository extends JpaRepository<MyListItem, Long> {

        List<MyListItem> findByUserId(Long userId);

        Optional<MyListItem> findByUserIdAndMovieId(
                        Long userId,
                        String movieId);

        void deleteByUserIdAndMovieId(
                        Long userId,
                        String movieId);
}
