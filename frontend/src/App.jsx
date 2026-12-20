
import { useState, useEffect } from "react";
import "./App.css";
import AdminPanel from "./AdminPanel";

const movies = [
  {
    id: 1,
    title: "Eetha",
    category: "Biography / Drama",
    year: 2026,
    recent: true,
    image: "https://cdn.district.in/movies-assets/images/cinema/2_Poster-b6738730-6ed5-11f1-b625-b7df497a32aa.jpg",
    description: "A biographical drama about life, dreams and determination.",
    trailer_url: "https://www.youtube.com/watch?v=nCa4BGy3MJ8"
  },
  {
    id: 2,
    title: "Maatrubhumi",
    category: "Action / Drama",
    year: 2026,
    recent: true,
    image: "https://www.hindustantimes.com/ht-img/img/2026/03/16/1200x1600/Maatrubhoomi_1773649795678_1773649823353_1773650127431.jpg",
    description: "An action drama filled with courage and emotion."
  },
  {
    id: 3,
    title: "Pyaade",
    category: "Thriller",
    year: 2026,
    recent: true,
    image: "https://cdn.district.in/movies-assets/images/cinema/PYYADDEE-df93abf0-e328-11f1-8c46-d33eb84fe5ca.jpg?im=Resize%2Cwidth%3D400",
    description: "A suspenseful thriller with unexpected twists."
  },
  {
    id: 4,
    title: "Mr. & Mrs. Grey",
    category: "Mystery / Thriller",
    year: 2026,
    recent: true,
    image: "https://cdn.district.in/movies-assets/images/cinema/mirs-af55b950-de65-11f1-98bb-978c3150db0e.jpg?im=Resize%2Cwidth%3D400",
    description: "A mystery story full of secrets and suspense."
  },
  {
    id: 5,
    title: "Ganesh: Dust to Stardust",
    category: "Biography / Musical",
    year: 2026,
    recent: true,
    image: "https://d2lnbwhcsmj8tp.cloudfront.net/ianslive_watermark/202609143941667.jpeg",
    description: "A musical journey about ambition and achievement."
  },
  {
    id: 6,
    title: "Idupu Kayitham",
    category: "Family Drama",
    year: 2026,
    recent: true,
    image: "https://cdn.district.in/movies-assets/images/cinema/idupu-poster-adce71a0-df58-11f1-832b-f395af77baac.jpg?im=Resize%2Cwidth%3D400",
    description: "A family drama about relationships and emotions."
  },
  {
    id: 7,
    title: "Bokshi",
    category: "Horror / Drama",
    year: 2026,
    recent: true,
    image: "https://image.tmdb.org/t/p/original/iHYu4aCDIjnt6aa5WmKZvmDPJvh.jpg",
    description: "A horror drama with a mysterious atmosphere."
  },
  {
    id: 8,
    title: "Sarvagunn Sampann",
    category: "Comedy",
    year: 2026,
    recent: true,
    image: "https://image.tmdb.org/t/p/w1280/4NuTkyRvcKtDuoYTnQ9UDaO7AU4.jpg",
    description: "A light-hearted comedy for entertainment."
  },
  {
    id: 9,
    title: "Inception",
    category: "Sci-Fi",
    year: 2010,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    description: "A skilled thief enters people's dreams to steal secrets."
  },
  {
    id: 10,
    title: "Interstellar",
    category: "Sci-Fi",
    year: 2014,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MotrY7wZ.jpg",
    description: "A journey through space in search of a new home for humanity."
  },
  {
    id: 11,
    title: "Avengers: Endgame",
    category: "Action",
    year: 2019,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    description: "The Avengers unite for one final battle."
  },
  {
    id: 12,
    title: "Joker",
    category: "Drama",
    year: 2019,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A character study of a troubled man in Gotham City."
  },
  {
    id: 13,
    title: "Dune",
    category: "Adventure",
    year: 2021,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "A young man travels to a dangerous desert planet."
  },
  {
    id: 14,
    title: "Spider-Man",
    category: "Action",
    year: 2021,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description: "A young superhero faces new challenges and enemies."
  },
  {
    id: 15,
    title: "Vivah",
    category: "Drama / Love Story",
    year: 2006,
    recent: false,
    image: "https://image.tmdb.org/t/p/w500/9O7gLzmreU0nGkIB6K3BsJbzvNv.jpg"
  }
];

// Official trailer IDs
const movieTrailers = {
  "inception": "YoHD9XEInc0",
  "interstellar": "zSWdZVtXT7E",
  "avengers: endgame": "hA6hldpSTF8",
  "joker": "t433PEQGErc",
  "dune": "n9xhJrPXop4",
  "spider-man": "JfVOs4VSpmA"
};

function getMovieTrailerId(movie) {
  const trailerUrl = movie?.trailer_url || "";

  if (trailerUrl) {
    try {
      const url = new URL(trailerUrl);

      if (url.hostname.includes("youtu.be")) {
        return url.pathname.split("/").filter(Boolean)[0] || null;
      }

      if (url.hostname.includes("youtube.com")) {
        if (url.searchParams.get("v")) {
          return url.searchParams.get("v");
        }

        const parts = url.pathname.split("/").filter(Boolean);

        if (
          parts.length >= 2 &&
          ["embed", "shorts", "live"].includes(parts[0])
        ) {
          return parts[1];
        }
      }
    } catch (error) {
      console.error("Invalid trailer URL:", error);
    }
  }

  const title = (movie?.title || "").trim().toLowerCase();
  return movieTrailers[title] || null;
}

function getTrailerSearchUrl(movie) {
  const title = encodeURIComponent(
    `${movie?.title || "Movie"} ${movie?.year || ""} official trailer`
  );

  return `https://www.youtube.com/results?search_query=${title}`;
}

function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const [movieCatalog, setMovieCatalog] = useState(movies);
  const [webSeries, setWebSeries] = useState([]);
const [tvShows, setTvShows] = useState([]);

  // HERO SLIDER INDEX
  const [heroIndex, setHeroIndex] = useState(0);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
const [searchLoading, setSearchLoading] = useState(false);
  const [myList, setMyList] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showPlayer, setShowPlayer] = useState(false);

  // PROFILE PHOTO
  const [profilePhoto, setProfilePhoto] = useState("");

  // EDIT PROFILE
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [editName, setEditName] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);

  // CHANGE PASSWORD
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  // FEATURED MOVIES
  const featuredMovies = movieCatalog.filter(
    (movie) => movie.image
  );

  const currentHeroMovie =
    featuredMovies[heroIndex] || featuredMovies[0];

  // AUTOMATIC HERO SLIDER
  useEffect(() => {
    if (featuredMovies.length <= 1) return;

    const timer = setInterval(() => {
      setHeroIndex((previousIndex) =>
        (previousIndex + 1) % featuredMovies.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredMovies.length]);


useEffect(() => {
  const query = search.trim();

  if (!query) {
    setSearchResults([]);
    return;
  }

  const timer = setTimeout(async () => {
    try {
      setSearchLoading(true);

      const response = await fetch(
        `http://localhost:8080/api/movies/search?query=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Movie search failed");
      }

      const data = await response.json();
      setSearchResults(data);

    } catch (error) {
      console.error("Movie search failed:", error);
      setSearchResults([]);

    } finally {
      setSearchLoading(false);
    }
  }, 300);

  return () => clearTimeout(timer);
}, [search]);


  // LOAD MOVIES FROM DIRECTUS
  async function loadMoviesFromDatabase() {
    try {
      const response = await fetch(
        "http://localhost:8055/items/Movies?filter[status][_eq]=published"
      );

      if (!response.ok) {
        throw new Error("Unable to load movies from Directus.");
      }

      const result = await response.json();

      const data = (result.data || []).map((movie) => ({
        id: `directus-${movie.id}`,
        directusId: movie.id,
        title: movie.title || "Untitled Movie",
        category: movie.category || "",
        year: movie.release_year || "",
        description: movie.description || "",
        image: movie.poster
          ? `http://localhost:8055/assets/${movie.poster}`
          : "https://placehold.co/500x750/222222/ffffff?text=StreamFlix",
        recent:
          Number(movie.release_year) >= new Date().getFullYear() - 1,
        trailer_url: movie.trailer_url || "",
        genre: movie.genre || [],
        language: movie.language || "",
        is_featured: movie.is_featured === "yes"
      }));

      setMovieCatalog((previousMovies) => {
        const existingIds = new Set(
          previousMovies.map((movie) => String(movie.id))
        );

        return [
          ...previousMovies,
          ...data.filter(
            (movie) => !existingIds.has(String(movie.id))
          )
        ];
      });

      console.log("Movies loaded successfully from Directus:", data);

    } catch (error) {
      console.error("Directus movie loading failed:", error);
    }
  }

  // LOAD WEB SERIES FROM DIRECTUS
  async function loadWebSeriesFromDirectus() {
    try {
      const response = await fetch(
        "http://localhost:8055/items/Web_Series?filter[status][_eq]=published"
      );

      if (!response.ok) {
        throw new Error("Unable to load web series from Directus.");
      }

      const result = await response.json();

      const data = (result.data || []).map((series) => ({
        id: `series-${series.id}`,
        directusId: series.id,
        title: series.title || "Untitled Web Series",
        category: series.category || "",
        year: series.year || "",
        description: series.description || "",
        image: series.poster
          ? `http://localhost:8055/assets/${series.poster}`
          : "https://placehold.co/500x750/222222/ffffff?text=StreamFlix",
        recent:
          Number(series.year) >= new Date().getFullYear() - 1,
        trailer_url: series.trailer_url || "",
        contentType: "series"
      }));

      setWebSeries(data);

      console.log("Web Series loaded successfully from Directus:", data);

    } catch (error) {
      console.error("Directus web series loading failed:", error);
    }
  }

// LOAD TV SHOWS FROM DIRECTUS
async function loadTvShowsFromDirectus() {
  try {
    const response = await fetch(
      "http://localhost:8055/items/TV_Shows?filter[status][_eq]=published"
    );

    if (!response.ok) {
      throw new Error("Unable to load TV Shows from Directus.");
    }

    const result = await response.json();

    const data = (result.data || []).map((show) => ({
      id: `tv-${show.id}`,
      directusId: show.id,
      title: show.title || "Untitled TV Show",
      category: show.category || "",
      year: show.year || "",
      description: show.description || "",
      image: show.poster
        ? `http://localhost:8055/assets/${show.poster}`
        : "https://placehold.co/500x750/222222/ffffff?text=StreamFlix",
      recent:
        Number(show.year) >= new Date().getFullYear() - 1,
      trailer_url: show.trailer_url || "",
      contentType: "tv"
    }));

    setTvShows(data);
    console.log("TV Shows loaded successfully from Directus:", data);

  } catch (error) {
    console.error("Directus TV Shows loading failed:", error);
  }
}


  // SIGNUP AND LOGIN
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (isSignup) {
      if (password !== confirmPassword) {
        setMessage("Passwords do not match!");
        return;
      }

      if (!/^[0-9]{10}$/.test(mobile)) {
        setMessage("Enter a valid 10-digit mobile number.");
        return;
      }

      if (!terms) {
        setMessage("Please accept the Terms and Conditions.");
        return;
      }
    }

    setLoading(true);

    try {
      const endpoint = isSignup
        ? "http://localhost:8080/api/users/signup"
        : "http://localhost:8080/api/users/login";

      const requestBody = isSignup
        ? {
            name: name.trim(),
            mobile: mobile.trim(),
            email: email.trim(),
            password
          }
        : {
            email: email.trim(),
            password
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
      });

      const responseText = await response.text();

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(result.message || "Login or signup failed.");
      }

      if (isSignup) {
        setMessage("Account created successfully! Please sign in.");
        setIsSignup(false);
        setName("");
        setMobile("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setTerms(false);
        return;
      }

      if (!result.id) {
        throw new Error("Invalid login response from server.");
      }

      setUser(result);

      await loadMoviesFromDatabase();
      await loadWebSeriesFromDirectus();
      await loadTvShowsFromDirectus();

      const listResponse = await fetch(
        `http://localhost:8080/api/my-list/${result.id}`
      );

      if (!listResponse.ok) {
        throw new Error("Unable to load My List.");
      }

      const listData = await listResponse.json();

      const savedMovies = (
        Array.isArray(listData) ? listData : []
      ).map((item) => ({
        id: String(item.movieId),
        movieId: String(item.movieId),
        title: item.title,
        category: item.category,
        year: item.year,
        image: item.image,
        description: item.description,
        recent: item.recent
      }));

      setMyList(savedMovies);

      const savedPhoto = localStorage.getItem(
        `streamflix-photo-${result.email}`
      );

      setProfilePhoto(savedPhoto || "");
      setIsLoggedIn(true);
      setMessage("");

    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }

  // OPEN EDIT PROFILE
  function openEditProfile() {
    setEditName(user?.name || "");
    setEditMobile(user?.mobile || "");
    setProfileMessage("");
    setShowEditProfile(true);
  }

  // UPDATE PROFILE
  async function handleUpdateProfile(e) {
    e.preventDefault();

    if (!editName.trim()) {
      setProfileMessage("Please enter your name.");
      return;
    }

    if (!/^\d{10}$/.test(editMobile.trim())) {
      setProfileMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setProfileLoading(true);
    setProfileMessage("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: user.email,
            name: editName.trim(),
            mobile: editMobile.trim()
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Profile update failed.");
      }

      setUser(result);
      setProfileMessage("Profile updated successfully!");
      setShowEditProfile(false);

    } catch (error) {
      setProfileMessage(error.message || "Unable to update profile.");
    } finally {
      setProfileLoading(false);
    }
  }

  // OPEN CHANGE PASSWORD
  function openChangePassword() {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setPasswordMessage("");
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmNewPassword(false);
    setShowChangePassword(true);
  }

  // CHANGE PASSWORD
  async function handleChangePassword(e) {
    e.preventDefault();
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordMessage("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordMessage("New passwords do not match!");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordMessage("New password must be different from current password.");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: user.email,
            password: currentPassword,
            mobile: newPassword
          })
        }
      );

      const resultText = await response.text();

      if (!response.ok) {
        throw new Error(resultText || "Password change failed.");
      }

      setPasswordMessage(resultText || "Password changed successfully!");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");

      setTimeout(() => {
        setShowChangePassword(false);
        setPasswordMessage("");
      }, 1500);

    } catch (error) {
      setPasswordMessage(error.message || "Unable to change password.");
    } finally {
      setPasswordLoading(false);
    }
  }

  // UPLOAD PROFILE PHOTO
  function handleProfilePhoto(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const photo = reader.result;

      try {
        if (user?.email) {
          localStorage.setItem(
            `streamflix-photo-${user.email}`,
            photo
          );
        }

        setProfilePhoto(photo);
      } catch (error) {
        alert("Photo could not be saved. Please choose a smaller image.");
      }
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  }

  // REMOVE PROFILE PHOTO
  function removeProfilePhoto() {
    if (user?.email) {
      localStorage.removeItem(`streamflix-photo-${user.email}`);
    }

    setProfilePhoto("");
  }

  // TOGGLE MY LIST
  async function toggleMyList(movie) {
    if (!user?.id) return;

    const alreadyAdded = myList.some(
      (item) => String(item.movieId) === String(movie.id)
    );

    try {
      if (alreadyAdded) {
        const response = await fetch(
          `http://localhost:8080/api/my-list/${user.id}/${encodeURIComponent(String(movie.id))}`,
          {
            method: "DELETE"
          }
        );

        if (!response.ok) {
          throw new Error("Unable to remove movie.");
        }

        setMyList((previousList) =>
          previousList.filter(
            (item) => String(item.movieId) !== String(movie.id)
          )
        );

      } else {
        const response = await fetch(
          `http://localhost:8080/api/my-list/${user.id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              movieId: String(movie.id),
              title: movie.title,
              category: movie.category,
              year: movie.year,
              image: movie.image,
              description: movie.description,
              recent: movie.recent
            })
          }
        );

        if (!response.ok) {
          throw new Error("Unable to add movie.");
        }

        const savedItem = await response.json();

        setMyList((previousList) => {
          if (
            previousList.some(
              (item) => String(item.movieId) === String(movie.id)
            )
          ) {
            return previousList;
          }

          return [...previousList, savedItem];
        });
      }

    } catch (error) {
      alert(error.message || "My List operation failed.");
    }
  }

  // OPEN MOVIE
  function openMovie(movie) {
    setSelectedMovie(movie);
    setShowPlayer(false);
    window.scrollTo(0, 0);
  }

  // BACK TO HOME
  function goBackToHome() {
    setSelectedMovie(null);
    setShowPlayer(false);
    window.scrollTo(0, 0);
  }

  // LOGOUT
  function logout() {
    setIsLoggedIn(false);
    setShowAdminPanel(false);
    setMovieCatalog(movies);
    setWebSeries([]);
    setTvShows([]);
    setHeroIndex(0);
    setUser(null);
    setPassword("");
    setSearch("");
    setMyList([]);
    setSelectedMovie(null);
    setShowPlayer(false);
    setProfilePhoto("");
    setShowEditProfile(false);
    setShowChangePassword(false);
  }

  // SEARCH MOVIES
const filteredMovies = search.trim()
  ? searchResults
  : movieCatalog;

// SEARCH WEB SERIES
const filteredWebSeries = webSeries.filter((series) =>
  series.title.toLowerCase().includes(search.toLowerCase())
);

// SEARCH TV SHOWS
const filteredTvShows = tvShows.filter((show) =>
  show.title.toLowerCase().includes(search.toLowerCase())
);

// RECENT AND POPULAR MOVIES
const recentMovies = filteredMovies.filter(
  (movie) => movie.recent
);

const popularMovies = filteredMovies.filter(
  (movie) => !movie.recent
);

  // MOVIE CARD
  function MovieCard({ movie }) {
    const added = myList.some(
      (item) => String(item.movieId) === String(movie.id)
    );

    return (
      <div
        className="movie-card"
        onClick={() => openMovie(movie)}
      >
        <img
          src={movie.image}
          alt={movie.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://placehold.co/500x750/222222/ffffff?text=StreamFlix";
          }}
        />

        <div className="movie-info">
          {movie.recent && (
            <span className="new-movie-tag">NEW RELEASE</span>
          )}

          <h3>{movie.title}</h3>
          <p>{movie.year} • {movie.category}</p>

          <button
            className="list-button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMyList(movie);
            }}
          >
            {added ? "✓ Added to My List" : "+ My List"}
          </button>
        </div>
      </div>
    );
  }

  // LOGGED-IN HOME PAGE
  if (isLoggedIn) {
    return (
<div className="home-page">
  <header className="home-navbar">
    <div
      className="home-logo"
      onClick={goBackToHome}
    >
      NETFLIX
    </div>


          <nav className="home-nav-links">
  <a href="#home" onClick={goBackToHome}>Home</a>
  <a href="#recent" onClick={goBackToHome}>New Releases</a>
  <a href="#movies" onClick={goBackToHome}>Movies</a>
  <a href="#tv-shows" onClick={goBackToHome}>TV Shows</a>
  <a href="#web-series" onClick={goBackToHome}>Web Series</a>
  <a href="#my-list" onClick={goBackToHome}>My List</a>
</nav>



          {user?.role === "ADMIN" && (
            <button
              className="logout-button"
              onClick={() => {
                setShowAdminPanel(true);
                setSelectedMovie(null);
                setShowPlayer(false);
                window.scrollTo(0, 0);
              }}
            >
              Admin Panel
            </button>
          )}

          <div className="home-user-area">
  <div className="profile-menu-container">

    <button
      className="profile-menu-trigger"
      type="button"
      onClick={() => setShowProfileMenu(!showProfileMenu)}
    >
      <img
        src={
          profilePhoto ||
          "https://placehold.co/100x100/26394b/ffffff?text=USER"
        }
        alt="Profile"
        className="profile-avatar"
      />

      <span>Welcome, {user?.name || "User"}</span>
      <span className="profile-arrow">
        {showProfileMenu ? "▲" : "▼"}
      </span>
    </button>

    {showProfileMenu && (
      <div className="profile-dropdown">

        <div className="profile-dropdown-info">
          <strong>{user?.name || "User"}</strong>
          <small>{user?.email}</small>
        </div>

        <label className="profile-dropdown-item">
          Change Profile Photo
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              handleProfilePhoto(e);
              setShowProfileMenu(false);
            }}
            hidden
          />
        </label>

        {profilePhoto && (
          <button
            className="profile-dropdown-item"
            onClick={() => {
              removeProfilePhoto();
              setShowProfileMenu(false);
            }}
          >
            Remove Photo
          </button>
        )}

        <button
          className="profile-dropdown-item"
          onClick={() => {
            openEditProfile();
            setShowProfileMenu(false);
          }}
        >
          Edit Profile
        </button>

        <button
          className="profile-dropdown-item"
          onClick={() => {
            openChangePassword();
            setShowProfileMenu(false);
          }}
        >
          Change Password
        </button>

        <button
          className="profile-dropdown-item logout-dropdown-item"
          onClick={logout}
        >
          Logout
        </button>

      </div>
    )}
  </div>
</div>
</header>

        {/* EDIT PROFILE POPUP */}
        {showEditProfile && (
          <div className="edit-profile-overlay">
            <div className="edit-profile-box">
              <button
                className="edit-profile-close"
                type="button"
                onClick={() => setShowEditProfile(false)}
              >
                ×
              </button>

              <h2>Edit Profile</h2>
              <p>Update your personal information.</p>

              <form onSubmit={handleUpdateProfile}>
                <label>Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  value={user?.email || ""}
                  readOnly
                  className="readonly-profile-input"
                />

                <label>Mobile Number</label>
                <input
                  type="tel"
                  value={editMobile}
                  onChange={(e) => setEditMobile(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  maxLength="10"
                  required
                />

                {profileMessage && (
                  <p className="profile-update-message">
                    {profileMessage}
                  </p>
                )}

                <button
                  className="save-profile-button"
                  type="submit"
                  disabled={profileLoading}
                >
                  {profileLoading ? "Saving..." : "Save Changes"}
                </button>

                <button
                  className="cancel-profile-button"
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}

        {/* CHANGE PASSWORD POPUP */}
        {showChangePassword && (
          <div className="edit-profile-overlay">
            <div className="edit-profile-box change-password-box">
              <button
                className="edit-profile-close"
                type="button"
                onClick={() => setShowChangePassword(false)}
              >
                ×
              </button>

              <h2>Change Password</h2>
              <p>Keep your StreamFlix account secure.</p>

              <form onSubmit={handleChangePassword}>
                <label>Current Password</label>
                <div className="password-field">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  >
                    {showCurrentPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <label>New Password</label>
                <div className="password-field">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    minLength="6"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <label>Confirm New Password</label>
                <div className="password-field">
                  <input
                    type={showConfirmNewPassword ? "text" : "password"}
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Confirm new password"
                    minLength="6"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                  >
                    {showConfirmNewPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {passwordMessage && (
                  <p className="profile-update-message">
                    {passwordMessage}
                  </p>
                )}

                <button
                  className="save-profile-button"
                  type="submit"
                  disabled={passwordLoading}
                >
                  {passwordLoading ? "Updating..." : "Update Password"}
                </button>

                <button
                  className="cancel-profile-button"
                  type="button"
                  onClick={() => setShowChangePassword(false)}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}

        {showAdminPanel ? (
          <AdminPanel
            user={user}
            onBack={() => setShowAdminPanel(false)}
            onMoviesUpdated={loadMoviesFromDatabase}
          />
        ) : showPlayer && selectedMovie ? (
          <section className="video-player-page">
            <button
              className="back-button"
              onClick={() => setShowPlayer(false)}
            >
              ← Back to Details
            </button>

            <h2>{selectedMovie.title} - Now Playing</h2>

            {getMovieTrailerId(selectedMovie) ? (
              <iframe
                key={selectedMovie.id}
                className="streamflix-video"
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  border: 0,
                  borderRadius: "12px"
                }}
                src={`https://www.youtube-nocookie.com/embed/${getMovieTrailerId(selectedMovie)}?autoplay=1&rel=0`}
                title={`${selectedMovie.title} official trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div
                className="trailer-not-found"
                style={{
                  padding: "35px 20px",
                  textAlign: "center",
                  background: "#202020",
                  borderRadius: "12px"
                }}
              >
                <h3>Official trailer is ready to search</h3>
                <p style={{ margin: "12px 0 20px" }}>
                  Open YouTube to find the official trailer for {selectedMovie.title}.
                </p>

                <a
                  href={getTrailerSearchUrl(selectedMovie)}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-block",
                    padding: "12px 20px",
                    background: "#e50914",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "6px",
                    fontWeight: "bold"
                  }}
                >
                  Search Official Trailer on YouTube
                </a>
              </div>
            )}

            <p className="sample-note">
              StreamFlix plays movie trailers. Full movies are not included.
            </p>
          </section>
        ) : selectedMovie ? (
          <section className="movie-details-page">
            <button
              className="back-button"
              onClick={goBackToHome}
            >
              ← Back to Home
            </button>

            <div className="movie-details-content">
              <img
                className="details-poster"
                src={selectedMovie.image}
                alt={selectedMovie.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/500x750/222222/ffffff?text=StreamFlix";
                }}
              />

              <div className="details-info">
                {selectedMovie.recent && (
                  <span className="new-movie-tag">NEW RELEASE</span>
                )}

                <h1>{selectedMovie.title}</h1>

                <p className="details-meta">
                  {selectedMovie.year} • {selectedMovie.category}
                </p>

                <p className="details-description">
                  {selectedMovie.description}
                </p>

                <button
                  className="play-now-button"
                  onClick={() => setShowPlayer(true)}
                >
                  ▶ Play Now
                </button>

                <button
                  className="details-list-button"
                  onClick={() => toggleMyList(selectedMovie)}
                >
                  {myList.some(
                    (item) => String(item.movieId) === String(selectedMovie.id)
                  )
                    ? "✓ Added to My List"
                    : "+ Add to My List"}
                </button>
              </div>
            </div>
          </section>
        ) : (
          <main id="home">
            {/* HERO BANNER */}
            {currentHeroMovie && (
              <section
                className="hero-banner"
                style={{
                  backgroundImage: `
                    linear-gradient(
                      90deg,
                      rgba(0,0,0,1) 0%,
                      rgba(0,0,0,0.75) 40%,
                      rgba(0,0,0,0.15) 100%
                    ),
                    linear-gradient(0deg, #080808, transparent 40%),
                    url("${currentHeroMovie.image}")
                  `,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >

                <div className="hero-search">
  <button
    className="hero-search-btn"
    onClick={() => setShowSearch((prev) => !prev)}
    title="Search"
  >
    🔍
  </button>

  {showSearch && (
    <input
      className="hero-search-input"
      type="text"
      placeholder="Search Movies, Web Series, TV Shows..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  )}
</div>
                <div className="hero-content">
                  <p className="hero-label">NOW STREAMING</p>

                  <h1>{currentHeroMovie.title}</h1>

                  <p>{currentHeroMovie.description}</p>

                  <div className="hero-buttons">
                    <button
                      className="play-now-button"
                      onClick={() => {
                        openMovie(currentHeroMovie);
                        setShowPlayer(true);
                      }}
                    >
                      ▶ Play Now
                    </button>

                    <button
                      className="hero-list-button"
                      onClick={() => toggleMyList(currentHeroMovie)}
                    >
                      {myList.some(
                        (item) => String(item.movieId) === String(currentHeroMovie.id)
                      )
                        ? "✓ Added to My List"
                        : "+ My List"}
                    </button>
                  </div>

                  <div className="hero-slider-controls">
                    <button
                      onClick={() =>
                        setHeroIndex(
                          (heroIndex - 1 + featuredMovies.length) %
                            featuredMovies.length
                        )
                      }
                    >
                      ❮
                    </button>

                    <span>
                      {heroIndex + 1} / {featuredMovies.length}
                    </span>

                    <button
                      onClick={() =>
                        setHeroIndex(
                          (heroIndex + 1) % featuredMovies.length
                        )
                      }
                    >
                      ❯
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* RECENTLY RELEASED */}
            <section className="movie-section" id="recent">
              <div className="section-heading">
                <h2>Recently Released</h2>
                 </div>

              {recentMovies.length > 0 ? (
                <div className="movie-grid">
                  {recentMovies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                  ))}
                </div>
              ) : (
                <p className="no-results">No recent movies found.</p>
              )}
            </section>

            {/* MOVIES */}
            <section className="movie-section" id="movies">
              <div className="section-heading">
                <h2>Popular Movies</h2>
              </div>

              {popularMovies.length > 0 ? (
                <div className="movie-grid">
                  {popularMovies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                  ))}
                </div>
              ) : (
                <p className="no-results">No movies found.</p>
              )}
            </section>


            {/* TV SHOWS */}
<section className="movie-section" id="tv-shows">
  <div className="section-heading">
    <h2>Popular TV Shows</h2>
  </div>

  {filteredTvShows.length > 0 ? (
    <div className="movie-grid">
      {filteredTvShows.map((show) => (
        <MovieCard movie={show} key={show.id} />
      ))}
    </div>
  ) : (
    <p className="no-results">No TV Shows found.</p>
  )}
</section>
{/* WEB SERIES */}
<section className="movie-section" id="web-series">
  <div className="section-heading">
    <h2>Popular Web Series</h2>
  </div>

  {filteredWebSeries.length > 0 ? (
    <div className="movie-grid">
      {filteredWebSeries.map((series) => (
        <MovieCard movie={series} key={series.id} />
      ))}
    </div>
  ) : (
    <p className="no-results">No web series found.</p>
  )}
</section>
            {/* MY LIST */}
            <section className="movie-section" id="my-list">
              <div className="section-heading">
                <h2>My List ({myList.length})</h2>
              </div>

              {myList.length === 0 ? (
                <p className="no-results">
                  Your list is empty. Add movies using the + My List button.
                </p>
              ) : (
                <div className="movie-grid">
                  {myList.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                  ))}
                </div>
              )}
            </section>
          </main>
        )}

        <footer className="home-footer">
          © 2026 StreamFlix. All rights reserved.
        </footer>
      </div>
    );
  }

  // LOGIN AND SIGNUP PAGE
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-logo">STREAMFLIX</h1>

        <h2>{isSignup ? "Create Account" : "Sign In"}</h2>

        <p className="auth-subtitle">
          {isSignup
            ? "Join StreamFlix and start exploring."
            : "Welcome back! Sign in to continue."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                maxLength="10"
                required
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isSignup && (
            <>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <label className="terms-label">
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                />
                I agree to the Terms and Conditions
              </label>
            </>
          )}

          {message && (
            <p className="auth-message">{message}</p>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isSignup
              ? "Sign Up"
              : "Sign In"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup
            ? "Already have an account?"
            : "New to StreamFlix?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage("");
            }}
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;
