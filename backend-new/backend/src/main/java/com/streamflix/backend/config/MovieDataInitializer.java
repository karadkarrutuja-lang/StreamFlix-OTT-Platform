
package com.streamflix.backend.config;

import com.streamflix.backend.entity.Movie;
import com.streamflix.backend.repository.MovieRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class MovieDataInitializer {

    @Bean
    CommandLineRunner initializeMovies(MovieRepository movieRepository) {
        return args -> {

            // Do not insert duplicates
            if (movieRepository.count() > 0) {
                return;
            }

            List<Movie> movies = List.of(
                    createMovie("Eetha", "Biography / Drama", 2026, true,
                            "https://cdn.district.in/movies-assets/images/cinema/2_Poster-b6738730-6ed5-11f1-b625-b7df497a32aa.jpg",
                            "A biographical drama about life, dreams and determination."),

                    createMovie("Maatrubhumi", "Action / Drama", 2026, true,
                            "https://www.hindustantimes.com/ht-img/img/2026/03/16/1200x1600/Maatrubhoomi_1773649795678_1773649823353_1773650127431.jpg",
                            "An action drama filled with courage and emotion."),

                    createMovie("Pyaade", "Thriller", 2026, true,
                            "https://cdn.district.in/movies-assets/images/cinema/PYYADDEE-df93abf0-e328-11f1-8c46-d33eb84fe5ca.jpg?im=Resize%2Cwidth%3D400",
                            "A suspenseful thriller with unexpected twists."),

                    createMovie("Mr. & Mrs. Grey", "Mystery / Thriller", 2026, true,
                            "https://cdn.district.in/movies-assets/images/cinema/mirs-af55b950-de65-11f1-98bb-978c3150db0e.jpg?im=Resize%2Cwidth%3D400",
                            "A mystery story full of secrets and suspense."),

                    createMovie("Ganesh: Dust to Stardust", "Biography / Musical", 2026, true,
                            "https://d2lnbwhcsmj8tp.cloudfront.net/ianslive_watermark/202609143941667.jpeg",
                            "A musical journey about ambition and achievement."),

                    createMovie("Idupu Kayitham", "Family Drama", 2026, true,
                            "https://cdn.district.in/movies-assets/images/cinema/idupu-poster-adce71a0-df58-11f1-832b-f395af77baac.jpg?im=Resize%2Cwidth%3D400",
                            "A family drama about relationships and emotions."),

                    createMovie("Bokshi", "Horror / Drama", 2026, true,
                            "https://image.tmdb.org/t/p/original/iHYu4aCDIjnt6aa5WmKZvmDPJvh.jpg",
                            "A horror drama with a mysterious atmosphere."),

                    createMovie("Sarvagunn Sampann", "Comedy", 2026, true,
                            "https://image.tmdb.org/t/p/w1280/4NuTkyRvcKtDuoYTnQ9UDaO7AU4.jpg",
                            "A light-hearted comedy for entertainment."),

                    createMovie("Inception", "Sci-Fi", 2010, false,
                            "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
                            "A skilled thief enters people's dreams to steal secrets."),

                    createMovie("Interstellar", "Sci-Fi", 2014, false,
                            "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MotrY7wZ.jpg",
                            "A journey through space in search of a new home for humanity."),

                    createMovie("Avengers: Endgame", "Action", 2019, false,
                            "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
                            "The Avengers unite for one final battle."),

                    createMovie("Joker", "Drama", 2019, false,
                            "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
                            "A character study of a troubled man in Gotham City."),

                    createMovie("Dune", "Adventure", 2021, false,
                            "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
                            "A young man travels to a dangerous desert planet."),

                    createMovie("Spider-Man", "Action", 2021, false,
                            "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
                            "A young superhero faces new challenges and enemies."));

            movieRepository.saveAll(movies);

            System.out.println("14 default StreamFlix movies inserted.");
        };
    }

    private Movie createMovie(
            String title,
            String category,
            int year,
            boolean recent,
            String image,
            String description) {

        Movie movie = new Movie();
        movie.setTitle(title);
        movie.setCategory(category);
        movie.setYear(year);
        movie.setRecent(recent);
        movie.setImage(image);
        movie.setDescription(description);

        return movie;
    }
}
