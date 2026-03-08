function ProfileCard({ name, bio, avatar, isFollowed, onToggle, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <p>{bio}</p>
      <button
        className={isFollowed ? "unfollow" : "follow"}
        onClick={(e) => {
          e.stopPropagation(); // prevent modal opening when clicking Follow
          onToggle();
        }}
      >
        {isFollowed ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;