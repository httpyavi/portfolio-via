/** The photo in a pixel-art frame, like picking a character. The photo itself is untouched. */
export function Portrait() {
  return (
    <figure className="avatar">
      <div className="avatar-frame px-frame">
        <img src="./img/via.webp" alt="Portrait of Via Celis" width="720" height="900" />
      </div>
      <figcaption>
        <span className="avatar-name" translate="no">Via Celis</span>
      </figcaption>
    </figure>
  );
}
