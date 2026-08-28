import { useRef } from "react";
import avatar from "../assets/avatar.png";
import { profile } from "../data";
import "./Avatar3D.css";

export default function Avatar3D() {
  const cardRef = useRef(null);
  const frameRef = useRef(0);

  function onPointerMove(e) {
    const card = cardRef.current;
    if (!card) return;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * 22;
      const rotateX = (0.5 - py) * 22;

      card.style.setProperty("--rx", `${rotateX}deg`);
      card.style.setProperty("--ry", `${rotateY}deg`);
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });
  }

  function onPointerLeave() {
    const card = cardRef.current;
    if (!card) return;
    cancelAnimationFrame(frameRef.current);
    card.style.setProperty("--rx", `0deg`);
    card.style.setProperty("--ry", `0deg`);
  }

  return (
    <div
      ref={cardRef}
      className="avatar3d"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="avatar3d__inner">
        <img src={avatar} alt={profile.name} className="avatar3d__img" />
        <div className="avatar3d__glare" />
        <div className="avatar3d__frame" />
        <div className="avatar3d__id">
          <span className="avatar3d__kicker">{profile.role}</span>
          <span className="avatar3d__name">{profile.name}</span>
        </div>
      </div>
    </div>
  );
}
