import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import axios from 'axios';
import RBush from 'rbush';
import * as fuzz from 'fuzzball'

interface Location {
  _id: string;
  Retail_Accounts: string;
  Address: string;
  City: string;
  State: string;
  ZipCode: number;
  CLASS_OF_TRADE: string;
  CHAIN: string;
  ADDRESS_ALL: string;
  LATITUD: string;
  LONGITUD: string;
  LOCATION: string;
  minX: number | any;
  minY: number | any;
  maxX: number | any;
  maxY: number | any;
  distance: number;
}

interface DataContextProps {
  updateLocations: () => Promise<void>;
  geocodeQuery: (query: string) => Promise<{ lat: number | any, lon: number | any } | null>;
  findNearbyLocations: (lat: number | any, lon: number | any, radius?: number | any) => Location[];
  findAllLocations: (lat: number | any, lon: number) => Location[];
  findLocationsByName: (name: string) => Location[];
}

const DataContext = createContext<DataContextProps | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
}

const rtree = new RBush<Location>();


export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  
  
  const updateLocations = async () => {
    try {
      const locations: Location[] = await axios.get('/assets/locations.json').then(res => res.data);
      rtree.clear();
      locations.forEach((location: any) => {
        const lat = parseFloat(location.LATITUD.replace(',', '.'));
        const lon = parseFloat(location.LONGITUD.replace(',', '.'));
        rtree.insert({
          minX: lat,
          minY: lon,
          maxX: lat,
          maxY: lon,
          ...location,
          LATITUD: lat.toString(),
          LONGITUD: lon.toString(),
          distance: 0
        });
      });
    } catch (error) {
      console.error('Error updating locations', error);
    }
  }; 

  const geocodeQuery = async (query: string) => {
    try {
      const usBoundingBox = '-125.00165,24.9493,-66.9326,49.5904'; 
      const response = await axios.get(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1&bounded=1&viewbox=${usBoundingBox}`);
      if (response.data && response.data.length > 0) {
        return { lat: parseFloat(response.data[0].lat), lon: parseFloat(response.data[0].lon) };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error geocoding query', error);
      return null;
    }
  }

  const findAllLocations = (lat: number, lon: number): Location[] => {
    return rtree.all().map(location => {
      const distanceInMeters = calculateDistance(lat, lon, parseFloat(location.LATITUD.replace(',', '.')), parseFloat(location.LONGITUD.replace(',', '.')));
      const distanceInMiles = distanceInMeters / 1609.34;
      location.distance = Math.round(distanceInMiles * 100) / 100;
      return location;
    }).sort((a, b) => a.distance - b.distance);
  };



  //This function is not being used because customer requeriments
  const findNearbyLocations = (lat: number, lon: number, radius: number = 1610000): Location[] => {
    const boundingBox = {
      minX: lat - radius,
      minY: lon - radius,
      maxX: lat + radius,
      maxY: lon + radius,
    };

    return rtree.search(boundingBox).filter(location => {
      const distanceInMeters = calculateDistance(lat, lon, parseFloat(location.LATITUD.replace(',', '.')), parseFloat(location.LONGITUD.replace(',', '.')));
      const distanceInMiles = distanceInMeters / 1609.34;
      location.distance = Math.round(distanceInMiles * 100) / 100;
      return distanceInMiles <= radius;
    }).sort((a, b) => a.distance - b.distance);

  };

  const findLocationsByName = (name: string): Location[] => {
    var locations = []

    // Busca resultados casi exactos y si no encuentra entonces hace una busqueda con fuzzball
    locations =  rtree.all().filter(location => location.Retail_Accounts.toLowerCase().includes(name.toLowerCase())).sort((a, b) => a.distance - b.distance).slice(0,100);
  
    if(locations.length === 0) {
      const allLocations: Location[] = rtree.all();

      // Obtener todos los nombres de cuentas minoristas
      const allRetailAccounts: string[] = allLocations.map(location => location.Retail_Accounts);
  
      // Realizar la búsqueda de coincidencias utilizando fuzzball con mejor coincidencia difusa
      const fuzzyResults: Array<[string, number, number]> = fuzz.extract(name, allRetailAccounts, { scorer: fuzz.token_set_ratio, limit: 100 });
  
      // Asociar cada resultado difuso con su ubicación correspondiente y su puntuación de coincidencia
      const locationsWithScores = fuzzyResults.map(([accountName, score]) => {
          const location = allLocations.find(location => location.Retail_Accounts === accountName)!;
          return { location, score };
      });
  
      // Ordenar los resultados primero por puntuación de coincidencia en orden descendente
      locationsWithScores.sort((a, b) => b.score - a.score);
  
      // Extraer las ubicaciones ordenadas por puntuación de coincidencia
      const sortedByScore = locationsWithScores.map(item => item.location);
  
      // Finalmente, ordenar las ubicaciones por distancia en orden ascendente, manteniendo el orden anterior
      sortedByScore.sort((a, b) => a.distance - b.distance);
  
      locations =  sortedByScore.slice(0, 50);
    }
    return locations;
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371e3; // metres
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance = R * c; // in metres
    return distance;
  };
  return (
    <DataContext.Provider value={{ updateLocations, geocodeQuery, findNearbyLocations, findAllLocations, findLocationsByName }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};