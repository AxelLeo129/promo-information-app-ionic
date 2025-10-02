import React, { useEffect, useRef, useState } from "react";
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonAlert,
  IonIcon,
  useIonViewWillLeave,
  useIonViewDidEnter,
  useIonViewDidLeave,
} from "@ionic/react";
import L, { LatLngTuple, LatLngExpression } from "leaflet";
import { search, navigate, checkmarkCircle  } from "ionicons/icons";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster";
import "./map.css";
import icon from "../img/cresta.png";
import { useData } from "../services/DataService";
import LocationSearchModal from "./LocationSearchModal";
import { Geolocation } from "@capacitor/geolocation";
import { useTranslation } from "react-i18next";
import { Capacitor } from "@capacitor/core";
import { NativeSettings, AndroidSettings, IOSSettings } from 'capacitor-native-settings';

const Map: React.FC = () => {
  const mapRef = useRef<HTMLDivElement | any>(null);
  const mapInstance = useRef<L.Map | any>(null);
  const markerClusterGroup = useRef<L.MarkerClusterGroup | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  /*
    AllLocations is used to have all locations in the map
    filteredLocations is to show some locations in Search Dialog
  */

  const [allLocations, setAllLocations] = useState<any[]>([]);
  const [filteredLocations, setFilteredLocations] = useState<any[]>([]);


  const [showAlert, setShowAlert] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const userMarker = useRef<L.Marker | null>(null);
  const watchId = useRef<any | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isFunctionExecuted, setIsFunctionExecuted] = useState(false);
  const [isFirstUpdate, setIsFirstUpdate] = useState(true);

  const [userDefaultLocation, setUserDefaultLocation] = useState<LatLngTuple>([40.7124767, -74.0074958]);



  const {
    updateLocations,
    geocodeQuery,
    findNearbyLocations,
    findAllLocations,
    findLocationsByName,
  } = useData();
  const { t } = useTranslation();

  useIonViewDidEnter(() => {
    setIsActive(true);
  });

  useIonViewDidLeave(() => {
    setIsActive(false);
  });

  const fetchLocations = async(currentUserLocation: LatLngTuple) => {
    try {
      await updateLocations();
      let locations: React.SetStateAction<any[]> = []     
      locations = await findAllLocations(
          currentUserLocation[0],
          currentUserLocation[1]
      );
      setAllLocations(locations);
      setFilteredLocations(locations.slice(0,100));
    } catch (error) {
      console.error("Error initializing locations:", error);
    }
  }
  const showDeniedAlert  = async() => {
    setAlertTitle("Permiso denegado" );
    setAlertMessage("Actualmente tiene una ubicación por defecto en Manhatan ya que el permiso de localizacion no fue consedido, para consederlo vaya a ajustes del telefono" );
    setShowAlert(true);
  }
  const requestPermissions = async() => {
    let statusLocation = '';
    if (Capacitor.getPlatform() === "ios") {
      // iOS
        const status = await Geolocation.requestPermissions({
          permissions: ["location"],
        });
        statusLocation = status.location;
    } else {
      // Android
      let status = await Geolocation.checkPermissions();
      if (status.location !== 'granted') {
        status = await Geolocation.requestPermissions();
      }
      statusLocation = status.location;
    }
    
    if(statusLocation === 'granted'){ 
      console.log("Debug7 granted")
      setCurrentPosition()
    }
    if(statusLocation === 'denied'){
      console.log("Debug7 denied")
      showDeniedAlert()
    }
    //setPermissionStatus(statusLocation);
  }


  const checkPermissions = async () => {
    requestPermissions();
  };

  
  /*
    Load map
  */
  useEffect(() => {
    console.log ("Debug7 Load map")
    const initializeMap = () => {
      if (mapRef.current && !mapInstance.current) {
        setTimeout(() => {
          const map = L.map(mapRef.current).setView(userDefaultLocation, 7);
          const searchControl = L.Control.extend({
            options: {
                position: 'bottomright'
            },
            onAdd: function () {
                const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom ');
                container.style.backgroundColor = 'white';
                container.style.width = '35px';
                container.style.height = '35px';
                container.style.cursor = 'pointer';
                container.innerHTML = '<img class="img-button" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' class=\'ionicon\' viewBox=\'0 0 512 512\'><path d=\'M456.69 421.39L362.6 327.3a173.81 173.81 0 0034.84-104.58C397.44 126.38 319.06 48 222.72 48S48 126.38 48 222.72s78.38 174.72 174.72 174.72A173.81 173.81 0 00327.3 362.6l94.09 94.09a25 25 0 0035.3-35.3zM97.92 222.72a124.8 124.8 0 11124.8 124.8 124.95 124.95 0 01-124.8-124.8z\'/></svg>"/>';
                container.onclick = function () {
                    setShowModal(true);
                };
                return container;
            }
          });

          const geolocationControl = L.Control.extend({
            options: {
                position: 'bottomright'
            },
          
          onAdd: function () {
              const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control ');
              container.style.backgroundColor = 'white';
              container.style.color = 'red';
              container.style.width = '35px';
              container.style.height = '35px';
              container.style.cursor = 'pointer';
              container.innerHTML = '<img class="img-button" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' class=\'ionicon\' viewBox=\'0 0 512 512\'><path d=\'M272 464a16 16 0 01-16-16.42V264.13a8 8 0 00-8-8H64.41a16.31 16.31 0 01-15.49-10.65 16 16 0 018.41-19.87l384-176.15a16 16 0 0121.22 21.19l-176 384A16 16 0 01272 464z\'/></svg>"/>';
              container.onclick = function () {
                  handleGeolocation(mapInstance.current);
              };
              return container;
          }
        });
        map.zoomControl.remove();
        L.control.zoom({ position: 'bottomright'  }).addTo(map);

        map.addControl(new searchControl());
        map.addControl(new geolocationControl());

        mapInstance.current = map;
        console.log ("Debug7 Load map mapInstance.current")

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        markerClusterGroup.current = L.markerClusterGroup();
        map.addLayer(markerClusterGroup.current);

          checkPermissions();
        }, 100);
      }
    };
    initializeMap();
  }, []);

  /*
    Show fetched locations on map
  */
  useEffect(() => {
    setTimeout(() => {
      if (markerClusterGroup.current) {
        markerClusterGroup.current.clearLayers(); 
        allLocations.forEach((location) => {
          const lat = parseFloat(location.LATITUD.replace(",", "."));
          const lon = parseFloat(location.LONGITUD.replace(",", "."));
          const customIcon = L.icon({
            iconUrl: "../assets/location_icon.png", 
            iconSize: [96, 96],
          });

          const marker = L.marker([lat, lon], { icon: customIcon }).bindPopup(`
            <div class="popup">
                <img src="${icon}" height="40" alt="Famosa Icon">
                <hr>
                <i class="eyebrown">${location.CLASS_OF_TRADE}</i>
                <h2>${location.Retail_Accounts}</h2>
                <p>${location.Address}, ${location.City}, ${location.State}, ${location.ZipCode}</p>
                <hr>
                <i>${location.CHAIN}</i>
                <i>•</i>
                <i>${location.distance} Miles</i>
                <a href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>
                </a>
            </div>
          `);

          markerClusterGroup.current?.addLayer(marker);
        });
      }
    }, 200);
  }, [allLocations]);


  const setCurrentPosition = async () => {
    const position = await Geolocation.getCurrentPosition();
    const userCoordinates = {
      lat: position.coords.latitude,
      lng: position.coords.longitude
    };
    //UserLocation is to have a global variable with user location, carefully because isnt refreshed
    /*setUserLocation([
      position.coords.latitude, 
      position.coords.longitude,
    ]);*/
    //Fetch all locations with user current params to calculate distance
    fetchLocations([
      position.coords.latitude, 
      position.coords.longitude,
    ]);

    console.log("Debug7 setCurrentPosition userCoordinates " + userCoordinates.lat)
    console.log("Debug7 setCurrentPosition userLocation " + userDefaultLocation[0])
    console.log("Debug7 mapInstance.current " + mapInstance.current)
    if (mapInstance.current) {
      const pulsingSvgIcon = L.divIcon({
        className: "pulse-marker-svg",
        html: `
          <svg width="48" height="48" viewBox="0 0 24 24">
            <circle class="center" cx="12" cy="12" r="4"/>
            <circle cx="12" cy="12" r="10"/>
          </svg>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      userMarker.current = L.marker(userCoordinates, {
        icon: pulsingSvgIcon,
      }).addTo(mapInstance.current);

      console.log("Debug7 setCurrentPosition" )
      mapInstance.current.setView(userCoordinates, 15);
    }
  }

  const handleGeolocation = async (map: L.Map) => {

    let statusLocation = '';
    if (Capacitor.getPlatform() === "ios") {
      // iOS
        const status = await Geolocation.requestPermissions({
          permissions: ["location"],
        });
        statusLocation = status.location;
    } else {
      // Android
      let status = await Geolocation.checkPermissions();
      if (status.location !== 'granted') {
        status = await Geolocation.requestPermissions();
      }
      statusLocation = status.location;
    }
    if (statusLocation === "granted") {
        try {
          const position = await Geolocation.getCurrentPosition();
          const userCoordinates = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };

          if (mapInstance.current) {
            mapInstance.current.setView(userCoordinates, 15);
          }
        } catch (error: any) {
          setAlertMessage(error.toString());
          setShowAlert(true);
          map.setView(userDefaultLocation, 7); 
        }
      } else {
        setAlertTitle("Permiso requerido");
        setAlertMessage("Location permission is required to use this feature. Please enable it in your device settings. Your default location will be Manhattan");
        setShowAlert(true);
        map.setView(userDefaultLocation, 7); 
      }
  };

  const handleSearchQueryChange = (event: CustomEvent) => {
    setSearchQuery(event.detail.value.toLowerCase());
  };

  const handleSearch = async (query: string) => {
    try {
      /*
      Esto queda deshabilitado ya que el cilente quiere que unicamente se busque por el nombre del establecimiento
      const geocodeResult = await geocodeQuery(query);
      if (geocodeResult) {
        const { lat, lon } = geocodeResult;
        const nearbyLocations = await findNearbyLocations(lat, lon);
        setFilteredLocations(nearbyLocations);
      } else {
        const locations = findLocationsByName(query);
        setFilteredLocations(locations);
      }
      */
      const locations = findLocationsByName(query);
      setFilteredLocations(locations);
    } catch (error) {
      console.error("Error searching locations:", error);
    }
  };

  const handleLocationSelect = (location: any) => {
    setShowModal(false);
    const lat = parseFloat(location.LATITUD.replace(",", "."));
    const lon = parseFloat(location.LONGITUD.replace(",", "."));
    if (mapInstance.current) {
      mapInstance.current.setView([lat, lon], 15);
    }
  };
  const openSettings = () => {
    if (Capacitor.getPlatform() === 'android') {
      NativeSettings.openAndroid({
        option: AndroidSettings.ApplicationDetails,
      });
    } else if (Capacitor.getPlatform() === 'ios') {
      NativeSettings.openIOS({
        option: IOSSettings.App,
      });
    } else {
      alert('Please manually open settings and enable geolocation');
    }
  };

  return (
    <IonContent fullscreen>
      <div id="map" ref={mapRef} ></div>
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={alertTitle}
          message={alertMessage}
          buttons={[
            { 
              text: 'OK',
              role: 'cancel'
            },
            {
              text: 'Settings',
              handler: () => {
                openSettings();
              }
            }
          ]}
        />
      <LocationSearchModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        onSearch={handleSearch}
        filteredLocations={filteredLocations}
        onLocationSelect={handleLocationSelect}
      />
    </IonContent>
  );
};

export default Map;