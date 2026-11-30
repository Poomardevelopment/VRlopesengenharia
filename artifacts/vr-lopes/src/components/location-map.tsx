"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

const LOCATION: [number, number] = [-3.0578224, -59.9621017];

export function LocationMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);

  useEffect(() => {
    let active = true;

    void import("leaflet").then(({ default: L }) => {
      if (!active || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center: LOCATION,
        zoom: 16,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      const marker = L.divIcon({
        className: "",
        html: '<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:#ef6c2f;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);transform:rotate(-45deg)"><span style="display:block;width:8px;height:8px;margin:7px auto;background:#fff;border-radius:50%"></span></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -28],
      });

      L.marker(LOCATION, { icon: marker })
        .addTo(map)
        .bindPopup(
          "<strong>V.R. Lopes Engenharia</strong><br>Rua Itaqueraima, 638, Novo Aleixo, Manaus – AM",
        )
        .openPopup();

      mapRef.current = map;
    });

    return () => {
      active = false;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      role="application"
      aria-label="Mapa interativo da localização da V.R. Lopes Engenharia"
    />
  );
}
