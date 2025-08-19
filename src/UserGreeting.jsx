function UserGreeting(props) {
  const welcomeMessage = (
    <h2 className="welcome_message">Welcome {props.username}</h2>
  );
  const loginPrompt = (
    <h2 className="login_prompt">Please log in to continue</h2>
  );

  return props.isLogged ? welcomeMessage : loginPrompt;
}

export default UserGreeting;
