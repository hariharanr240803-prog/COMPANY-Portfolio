const scenes = [
  "shop",
  "health",
  "school",
  "office",
  "stay",
  "property",
  "startup",
  "local",
];
export default function IndustryArt({ index }: { index: number }) {
  return (
    <div className={"industry-art art-" + scenes[index]} aria-hidden="true">
      <div className="art-ground" />
      <div className="art-building">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="art-detail">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
