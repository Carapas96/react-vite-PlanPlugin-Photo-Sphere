import { useEffect, useRef } from "react";
import { Viewer } from "@photo-sphere-viewer/core";
import { PlanPlugin } from "@photo-sphere-viewer/plan-plugin";
import '@photo-sphere-viewer/plan-plugin/index.css';
import "@photo-sphere-viewer/core/index.css";
import { TileLayer } from 'leaflet';

export default function TestPlanPlugin() {
    const containerRef = useRef(null);

    useEffect(() => {
        const viewer = new Viewer({
            container: containerRef.current,
            panorama: "https://photo-sphere-viewer-data.netlify.app/assets/sphere.jpg",
            caption: "Exemplo com PlanPlugin",

            plugins: [
                PlanPlugin.withConfig({
                    defaultZoom: 14,
                    coordinates: [6.78677, 44.58241],
                    bearing: '120deg',
                    layers: [
                        {
                            name: 'OpenTopoMap',
                            layer: new TileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
                                subdomains: ['a', 'b', 'c'],
                                maxZoom: 17,
                            }),
                            attribution: '&copy; OpenTopoMap',
                        },
                        {
                            name: "OpenStreetMap",
                            urlTemplate: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
                            attribution: "&copy; OpenStreetMap contributors",
                        },
                        {
                            name: "Toner Lite",
                            urlTemplate: "https://stamen-tiles.a.ssl.fastly.net/toner-lite/{z}/{x}/{y}.png",
                            attribution: "&copy; Stamen Design",
                        },
                        {
                            name: "Satellite",
                            urlTemplate: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
                            attribution: "&copy; Esri",
                        },
                    ],
                }),
            ],
        });

        return () => {
            viewer.destroy();
        };
    }, []);

    return (
        <div>
            <h2></h2>
            <div
                ref={containerRef}
                style={{ width: "100%", height: "600px",margin:"1rem"}}
            />
        </div>
    );
}
