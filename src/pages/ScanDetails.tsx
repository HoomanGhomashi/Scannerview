import { useEffect, useState } from "react";
import "../styles/ScanDetails.css";
import scanImage from "../assets/S.jpg";
import type { ApiResponse } from "../types/ScanDetailsTypes";
export function ScanDetails() {
    const username = JSON.parse(localStorage.getItem("user") || "null");
    const [activeTab, setActiveTab] = useState<"raw" | "processed">("raw");
    const [scanData, setScanData] = useState<ApiResponse | null>(null);

    useEffect(() => {
        fetch("/scanData.json")
            .then(res => res.json())
            .then(data => setScanData(data));
    }, []);

    const data = scanData ? scanData[activeTab] : null;

    const handleExport = () => {
        if (!data) return;

        const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${username.username}-scan-data.json`;
        link.click();
    };

    return (
        <div className="scan-details">
            <img
                className="model-image "
                src={scanImage}
                alt="3D anatomical body model shown in a digital medical interface, displaying a neutral standing human silhouette used for scan analysis in a dark futuristic dashboard environment, conveying a clinical and technical tone"
            />


            {/* Tabs */}
            <div className="tabs">
                <button
                    className={activeTab === "raw" ? "active" : ""}
                    onClick={() => setActiveTab("raw")}
                >
                    Raw Data
                </button>
                <button
                    className={activeTab === "processed" ? "active" : ""}
                    onClick={() => setActiveTab("processed")}
                >
                    Processed Data
                </button>
            </div>

            {/* نمایش داده */}
            {!data ? (
                <p>Loading scan data...</p>
            ) : (
                <div className="measurements ">
                    <h3>Body Measurements</h3>
                    <ul>
                        <li>Wrist: {data.wrist} cm</li>
                        <li>Forearm: {data.forearm} cm</li>
                        <li>Bicep: {data.bicep} cm</li>
                        <li>Length: {data.length} cm</li>
                    </ul>
                </div>
            )}

            <button className="export-btn" onClick={handleExport}>
                Export Scan
            </button>
        </div>
    );
}
