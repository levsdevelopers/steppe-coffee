// eslint-disable-next-line no-unused-vars
export default function WebCard({ text, icon: Icon }) {
  return (
    <div className="card_web">
      <Icon size={52} color="black" />
      <p>{text}</p>
    </div>
  );
}
