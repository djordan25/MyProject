import { landOf, type MapView } from '../lib/mapLayout';

/** The sea and land of a map, on which its places are drawn. */
export default function MapGround({ view }: { view: MapView }) {
  const { path, borders, lakes } = landOf(view);
  const line = 0.25 * view.u;
  return (
    <>
      <rect className="map-sea" x={view.x} y={view.y} width={view.w} height={view.h} />
      <path className="map-land" d={path} strokeWidth={line} />
      {borders && <path className="map-land border" d={borders} strokeWidth={line} />}
      {lakes && <path className="map-land lake" d={lakes} strokeWidth={line} />}
    </>
  );
}
