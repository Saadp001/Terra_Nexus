/* Leaflet interactive map and API integrations */
(function(){
'use strict';
const container=document.getElementById('map-container');
if(!container||typeof L==='undefined')return;

// Map Initialization
const map=L.map(container,{center:[28.6139,77.2090],zoom:5,zoomControl:false,attributionControl:false,scrollWheelZoom:true});
L.control.zoom({position:'bottomright'}).addTo(map);
const darkTile=L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{maxZoom:19,subdomains:'abcd'});
const satTile=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:18});
darkTile.addTo(map);

let currentLayer='map';
document.getElementById('btn-map-view')?.addEventListener('click',function(){if(currentLayer==='map')return;map.removeLayer(satTile);darkTile.addTo(map);currentLayer='map';this.classList.add('active');document.getElementById('btn-satellite-view').classList.remove('active')});
document.getElementById('btn-satellite-view')?.addEventListener('click',function(){if(currentLayer==='sat')return;map.removeLayer(darkTile);satTile.addTo(map);currentLayer='sat';this.classList.add('active');document.getElementById('btn-map-view').classList.remove('active')});

// Single Marker
const pulseIcon=L.divIcon({className:'map-marker-pulse',html:'<div class="map-pulse-outer"><div class="map-pulse-inner"></div></div>',iconSize:[20,20],iconAnchor:[10,10]});
let currentMarker = L.marker([28.6139,77.2090],{icon:pulseIcon}).addTo(map);

// Inject marker CSS if not present
if (!document.getElementById('map-style-inject')) {
  const style=document.createElement('style');
  style.id = 'map-style-inject';
  style.textContent=`
  .map-marker-pulse{background:none!important;border:none!important}
  .map-pulse-outer{width:20px;height:20px;border-radius:50%;background:rgba(0,212,255,0.2);display:flex;align-items:center;justify-content:center;animation:mapPulse 2s ease-in-out infinite}
  .map-pulse-inner{width:8px;height:8px;border-radius:50%;background:var(--accent-blue,#00D4FF);box-shadow:0 0 8px rgba(0,212,255,0.6)}
  @keyframes mapPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.5);opacity:0.5}}
  `;
  document.head.appendChild(style);
}
setTimeout(()=>map.invalidateSize(),500);

// Global State
let currentLocationData = {
  name: 'New Delhi, India',
  lat: 28.6139,
  lon: 77.2090,
  weather: null,
  aqi: null
};

// Weather Code mapping
const getWeatherDesc = (code) => {
  if(code===0) return 'Clear Sky';
  if(code<=3) return 'Partly Cloudy';
  if(code===45||code===48) return 'Foggy';
  if(code>=51&&code<=55) return 'Drizzle';
  if(code>=61&&code<=65) return 'Rain';
  if(code>=71&&code<=77) return 'Snow';
  if(code>=95) return 'Thunderstorm';
  return 'Cloudy';
};

// AQI mapping
const getAQIDesc = (aqi) => {
  if(!aqi) return {label:'Unknown',color:'--text-muted'};
  if(aqi<=20) return {label:'Good',color:'--accent-green'};
  if(aqi<=40) return {label:'Fair',color:'var(--accent-green)'};
  if(aqi<=60) return {label:'Moderate',color:'--accent-gold'};
  if(aqi<=80) return {label:'Poor',color:'--accent-red'};
  return {label:'Very Poor',color:'--accent-red'};
};

const getTrafficMock = (lat, lon) => {
  const hash = Math.abs(Math.sin(lat * lon) * 100);
  if(hash < 30) return {status: 'Light', pct: Math.floor(hash), color: '--accent-green'};
  if(hash < 70) return {status: 'Moderate', pct: Math.floor(hash), color: '--accent-gold'};
  return {status: 'Heavy', pct: Math.floor(hash), color: '--accent-red'};
};

// Update Left Panel
const updateDashboardUI = () => {
  const { name, lat, lon, weather, aqi } = currentLocationData;
  document.querySelector('.dashboard__location-pin').innerHTML = `&#x1F4CD; ${name}`;
  document.querySelector('.dashboard__coords').innerText = `${parseFloat(lat).toFixed(4)} N, ${parseFloat(lon).toFixed(4)} E`;

  const infoCards = document.querySelectorAll('.dashboard__info-item');
  if(infoCards.length >= 3) {
    // AQI
    const aqiData = getAQIDesc(aqi?.european_aqi);
    infoCards[0].innerHTML = `
      <div class="dashboard__info-icon">&#x1F32C;</div>
      <div>
        <div class="dashboard__info-label">AIR QUALITY</div>
        <div class="dashboard__info-value" style="color: var(${aqiData.color})">${aqiData.label}</div>
        <div class="dashboard__info-sub">AQI ${aqi?.european_aqi || '--'}</div>
      </div>
    `;

    // Traffic (Mock)
    const traffic = getTrafficMock(lat, lon);
    infoCards[1].innerHTML = `
      <div class="dashboard__info-icon">&#x1F697;</div>
      <div>
        <div class="dashboard__info-label">TRAFFIC STATUS</div>
        <div class="dashboard__info-value" style="color: var(${traffic.color})">${traffic.status}</div>
        <div class="dashboard__info-sub">${traffic.pct}% Congested</div>
      </div>
    `;

    // Weather
    const temp = weather?.current?.temperature_2m;
    const code = weather?.current?.weather_code;
    const desc = code !== undefined ? getWeatherDesc(code) : '--';
    infoCards[2].innerHTML = `
      <div class="dashboard__info-icon">&#x2600;</div>
      <div>
        <div class="dashboard__info-label">WEATHER</div>
        <div class="dashboard__info-value">${temp !== undefined ? temp + ' C' : '--'}</div>
        <div class="dashboard__info-sub">${desc}</div>
      </div>
    `;
  }



};

// Fetch Weather & AQI
const fetchLocationData = async (lat, lon, name) => {
  currentLocationData = { name, lat, lon, weather: null, aqi: null };
  updateDashboardUI(); // Update immediately with loading state/coords

  try {
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=auto`);
    if(weatherRes.ok) currentLocationData.weather = await weatherRes.json();
  } catch (e) { console.error("Weather API Error:", e); }

  try {
    const aqiRes = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi`);
    if(aqiRes.ok) currentLocationData.aqi = (await aqiRes.json()).current;
  } catch (e) { console.error("AQI API Error:", e); }

  updateDashboardUI();
};

// Search API (Nominatim)
const searchInput = document.getElementById('map-search');
const autocompleteBox = document.getElementById('search-autocomplete');
let debounceTimer;

const performSearch = async (query) => {
  if(!query) {
    autocompleteBox.classList.add('hidden');
    autocompleteBox.innerHTML = '';
    return;
  }
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
    const data = await res.json();
    
    if(data.length === 0) {
      autocompleteBox.innerHTML = '<div class="autocomplete-item" style="color:var(--text-muted)">No locations found</div>';
    } else {
      autocompleteBox.innerHTML = data.map(item => `
        <div class="autocomplete-item" data-lat="${item.lat}" data-lon="${item.lon}" data-name="${item.display_name.split(',')[0]}">
          ${item.display_name}
        </div>
      `).join('');
    }
    autocompleteBox.classList.remove('hidden');
  } catch (e) {
    console.error("Geocoding Error:", e);
  }
};

searchInput?.addEventListener('input', (e) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => performSearch(e.target.value.trim()), 400);
});

// Handle Autocomplete Click
document.addEventListener('click', (e) => {
  const item = e.target.closest('.autocomplete-item');
  if(item && item.hasAttribute('data-lat')) {
    const lat = parseFloat(item.getAttribute('data-lat'));
    const lon = parseFloat(item.getAttribute('data-lon'));
    const name = item.getAttribute('data-name');
    
    searchInput.value = name;
    autocompleteBox.classList.add('hidden');
    
    // Update Map
    map.flyTo([lat, lon], 11, {duration: 1.5});
    currentMarker.setLatLng([lat, lon]);
    
    // Fetch Data
    fetchLocationData(lat, lon, name);
  } else if (!e.target.closest('.dashboard__search-bar')) {
    autocompleteBox?.classList.add('hidden');
  }
});

// Initial Fetch for default location (New Delhi)
fetchLocationData(28.6139, 77.2090, 'New Delhi');

// Modal Logic
const modal = document.getElementById('report-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const reportBtn = document.querySelector('.dashboard__report-btn');

const populateModal = () => {
  const { name, lat, lon, weather, aqi } = currentLocationData;
  document.getElementById('modal-city').innerText = name;
  document.getElementById('modal-coords').innerText = `${parseFloat(lat).toFixed(4)} N, ${parseFloat(lon).toFixed(4)} E`;
  
  const w = weather?.current;
  const d = weather?.daily;
  
  document.getElementById('modal-weather').innerText = w?.weather_code !== undefined ? getWeatherDesc(w.weather_code) : 'N/A';
  document.getElementById('modal-temp').innerText = w?.temperature_2m !== undefined ? `${w.temperature_2m} °C` : 'N/A';
  document.getElementById('modal-feels').innerText = w?.apparent_temperature !== undefined ? `${w.apparent_temperature} °C` : 'N/A';
  document.getElementById('modal-humidity').innerText = w?.relative_humidity_2m !== undefined ? `${w.relative_humidity_2m}%` : 'N/A';
  document.getElementById('modal-wind').innerText = w?.wind_speed_10m !== undefined ? `${w.wind_speed_10m} km/h` : 'N/A';
  
  const aqiData = getAQIDesc(aqi?.european_aqi);
  document.getElementById('modal-aqi').innerText = aqi?.european_aqi !== undefined ? `${aqi.european_aqi} (${aqiData.label})` : 'N/A';
  
  const formatTime = (isoString) => {
    if(!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };
  
  document.getElementById('modal-sunrise').innerText = d?.sunrise?.[0] ? formatTime(d.sunrise[0]) : 'N/A';
  document.getElementById('modal-sunset').innerText = d?.sunset?.[0] ? formatTime(d.sunset[0]) : 'N/A';
  
  const popMock = Math.floor(Math.abs(Math.sin(lat)) * 5000000 + 50000).toLocaleString();
  document.getElementById('modal-population').innerText = popMock;
  document.getElementById('modal-traffic').innerText = getTrafficMock(lat, lon).status;
};

reportBtn?.addEventListener('click', () => {
  populateModal();
  modal.classList.remove('hidden');
});

modalCloseBtn?.addEventListener('click', () => {
  modal.classList.add('hidden');
});

modal?.addEventListener('click', (e) => {
  if(e.target === modal) modal.classList.add('hidden');
});

})();
