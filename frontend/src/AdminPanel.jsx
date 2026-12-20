
import { useEffect, useState } from "react";
import "./AdminPanel.css";

const API = "http://localhost:8080/api/admin";

function AdminPanel({ user, onBack, onMoviesUpdated }) {
  const [dashboard, setDashboard] = useState({
    totalMovies: 0,
    totalUsers: 0
  });

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    category: "",
    year: "",
    image: "",
    description: "",
    recent: false
  };

  const [form, setForm] = useState(emptyForm);

  async function loadData() {
    try {
      setLoading(true);

      const dashboardResponse = await fetch(
        `${API}/dashboard/${user.id}`
      );

      const moviesResponse = await fetch(
        `${API}/movies/${user.id}`
      );

      if (!dashboardResponse.ok || !moviesResponse.ok) {
        throw new Error("Admin access denied or server error.");
      }

      const dashboardData = await dashboardResponse.json();
      const movieData = await moviesResponse.json();

      setDashboard(dashboardData);
      setMovies(movieData);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [user.id]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const movieData = {
      ...form,
      year: Number(form.year)
    };

    try {
      const url = editingId
        ? `${API}/movies/${user.id}/${editingId}`
        : `${API}/movies/${user.id}`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(movieData)
      });

      if (!response.ok) {
        throw new Error("Unable to save movie.");
      }

      setMessage(
        editingId
          ? "Movie updated successfully!"
          : "Movie added successfully!"
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadData();
      onMoviesUpdated();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editMovie(movie) {
    setEditingId(movie.id);

    setForm({
      title: movie.title || "",
      category: movie.category || "",
      year: movie.year || "",
      image: movie.image || "",
      description: movie.description || "",
      recent: movie.recent || false
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  async function deleteMovie(movieId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API}/movies/${user.id}/${movieId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Unable to delete movie.");
      }

      setMessage("Movie deleted successfully!");

      await loadData();
      onMoviesUpdated();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
  }

  return (
    <div className="admin-page">

      <div className="admin-header">
        <div>
          <h1>STREAMFLIX ADMIN</h1>
          <p>Manage your OTT platform</p>
        </div>

        <button className="admin-back-button" onClick={onBack}>
          Back to Home
        </button>
      </div>

      <div className="admin-content">

        <h2>Dashboard</h2>

        {loading ? (
          <p>Loading dashboard...</p>
        ) : (
          <div className="admin-stats">

            <div className="admin-stat-card">
              <h3>Total Movies</h3>
              <strong>{dashboard.totalMovies}</strong>
            </div>

            <div className="admin-stat-card">
              <h3>Total Users</h3>
              <strong>{dashboard.totalUsers}</strong>
            </div>

          </div>
        )}

        <div className="admin-form-section">

          <h2>
            {editingId ? "Edit Movie" : "Add New Movie"}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form">

            <input
              name="title"
              placeholder="Movie Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              name="category"
              placeholder="Movie Category"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              name="year"
              type="number"
              placeholder="Release Year"
              value={form.year}
              onChange={handleChange}
              required
            />

            <input
              name="image"
              placeholder="Poster Image URL"
              value={form.image}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Movie Description"
              value={form.description}
              onChange={handleChange}
              required
            />

            <label className="admin-checkbox">
              <input
                type="checkbox"
                name="recent"
                checked={form.recent}
                onChange={handleChange}
              />
              Recently Released
            </label>

            <button type="submit" className="admin-submit-button">
              {editingId ? "Update Movie" : "Add Movie"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-cancel-button"
                onClick={cancelEdit}
              >
                Cancel Edit
              </button>
            )}

          </form>

          {message && (
            <p className="admin-message">{message}</p>
          )}

        </div>

        <div className="admin-movies-section">

          <h2>Manage Movies ({movies.length})</h2>

          {loading ? (
            <p>Loading movies...</p>
          ) : (
            <div className="admin-movie-list">

              {movies.map(movie => (
                <div className="admin-movie-item" key={movie.id}>

                  <img
                    src={movie.image}
                    alt={movie.title}
                  />

                  <div className="admin-movie-details">
                    <h3>{movie.title}</h3>
                    <p>{movie.category} | {movie.year}</p>
                  </div>

                  <div className="admin-movie-actions">

                    <button onClick={() => editMovie(movie)}>
                      Edit
                    </button>

                    <button
                      className="admin-delete-button"
                      onClick={() => deleteMovie(movie.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default AdminPanel;
