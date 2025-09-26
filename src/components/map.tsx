"use client";

import Image from "next/image";
import { Button } from "./ui/button";

interface Location {
  name: string;
  lat: number;
  lng: number;
}

interface MapProps {
  center: {
    lat: number;
    lng: number;
  };
  locations: Location[];
}

export function Map({ center, locations }: MapProps) {
  // In a real application, you would use a library like Google Maps React.
  // This is a placeholder to demonstrate the concept without an API key.
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!googleMapsApiKey) {
    return (
        <div className="relative w-full h-96 rounded-lg bg-muted flex flex-col items-center justify-center text-center p-4">
            <p className="text-muted-foreground font-semibold mb-2">Map Placeholder</p>
            <p className="text-sm text-muted-foreground mb-4">
                To enable the interactive map, please add your Google Maps API Key to a `.env.local` file:
            </p>
            <code className="bg-background text-foreground p-2 rounded-md text-xs">
                NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_API_KEY
            </code>
            <Button asChild variant="link" className="mt-4">
                <a href="https://developers.google.com/maps/documentation/javascript/get-api-key" target="_blank" rel="noopener noreferrer">
                    Get an API Key
                </a>
            </Button>
        </div>
    );
  }

  // Construct the static map URL
  const markers = locations.map(loc => `markers=color:red%7C${loc.lat},${loc.lng}`).join('&');
  const mapSrc = `https://maps.googleapis.com/maps/api/staticmap?center=${center.lat},${center.lng}&zoom=11&size=600x400&maptype=roadmap&${markers}&key=${googleMapsApiKey}`;

  const handleDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${center.lat},${center.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg">
      <Image
        src={mapSrc}
        alt="Map showing doctor locations"
        fill
        className="object-cover"
      />
      <div className="absolute bottom-4 right-4">
        <Button onClick={handleDirections}>
            Get Directions
        </Button>
      </div>
    </div>
  );
}
