import React, { Component } from "react";

class UserFetcher extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userId: "",
      user: null,
      loading: false,
      error: null,
      notFound: false,
    };
  }

  handleChange = (event) => {
    this.setState({ userId: event.target.value });
  };

  handleFetch = () => {
    const { userId } = this.state;

    if (!userId || isNaN(userId) || userId < 1 || userId > 10) {
      this.setState({
        user: null,
        notFound: true,
        loading: false,
        error: null,
      });
      return;
    }

    this.setState({
      loading: true,
      error: null,
      notFound: false,
      user: null,
    });

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network error");
        }
        return response.json();
      })
      .then((data) => {
        if (data && data.id) {
          this.setState({ user: data, loading: false });
        } else {
          this.setState({ notFound: true, loading: false });
        }
      })
      .catch(() => {
        this.setState({ error: "Something went wrong", loading: false });
      });
  };

  render() {
    const { userId, user, loading, error, notFound } = this.state;

    return (
      <div className="user-fetcher">
        <h2>Fetch User Details</h2>
        <input
          type="text"
          placeholder="Enter User ID (1–10)"
          value={userId}
          onChange={this.handleChange}
        />
        <button onClick={this.handleFetch}>Fetch User</button>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {notFound && <p style={{ color: "red" }}>User not found</p>}

        {user && (
          <div>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Website:</strong> {user.website}
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default UserFetcher;
