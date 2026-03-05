import { memo, useEffect } from "react";
import { useMap } from "react-leaflet";

export default memo(function ZoomScaler() {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const container = map.getContainer();
    container.style.setProperty("--icon-scale", 1);
  }, [map]);

  return null;
});
