import "./Card.css";

export default function Card(params) {
  let { upperText, icon, mainText, userStatus, className } = params;
  return (
    <div className="main-container">
      <div className="text-icon">
        <p>{upperText}</p>
        <div className={className}>{icon}</div>
      </div>
      <div className="card-content">
        <div className="content-main">{mainText}</div>
        <p>{userStatus}</p>
      </div>
    </div>
  );
}
