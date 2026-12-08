
import { useState } from "react";
import VideoConverter from "./VideoConverter";
import "./Home.css";

function Home({ isLoggedIn, onLogout, onLogin, onDeleteAccount }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteAccount = async () => {
    setDeleteError("");
    setIsDeleting(true);

    try {
      await onDeleteAccount();
      setConfirmDelete(false);
    } catch (error) {
      setDeleteError(error.message || "Unable to delete account.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="home-container">
      <h1>Video Converter</h1>

      <p>
        Convert your videos easily.
      </p>

      {isLoggedIn ? (
        <div className="home-actions">
          <button type="button" onClick={onLogout}>
            Logout
          </button>

          {!confirmDelete ? (
            <button
              type="button"
              className="danger-button"
              onClick={() => {
                setDeleteError("");
                setConfirmDelete(true);
              }}
            >
              Delete Account
            </button>
          ) : (
            <div className="delete-confirmation">
              <p>
                This permanently deletes your account. Continue?
              </p>

              <div className="home-actions">
                <button
                  type="button"
                  className="danger-button"
                  onClick={handleDeleteAccount}
                  disabled={isDeleting}
                >
                  {isDeleting
                    ? "Deleting..."
                    : "Confirm Delete Account"}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setConfirmDelete(false);
                    setDeleteError("");
                  }}
                  disabled={isDeleting}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {deleteError && (
            <p className="delete-error" role="alert">
              {deleteError}
            </p>
          )}
        </div>
      ) : (
        <div className="home-actions">
          <p className="guest-message">
            You are using the site as a guest.
          </p>

          <button type="button" onClick={onLogin}>
            Login
          </button>
        </div>
      )}

      <div className="converter-section">
        <VideoConverter isLoggedIn={isLoggedIn} />
      </div>
    </div>
  );
}

export default Home;
