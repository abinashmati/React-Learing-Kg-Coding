const WelcomeMessage = ({ handleGetPostsClick }) => {
  return (
    <center className="welcome-message">
      <h1>There are no post to show</h1>
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleGetPostsClick}
      >
        Get Posts from server
      </button>
    </center>
  );
};
export default WelcomeMessage;
