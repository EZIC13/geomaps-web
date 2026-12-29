# geomaps-web
The frontend for geomaps.dev: an interactive 3D globe. Click anywhere to drop a pin and see more information on your destination!

## Features
- **3D globe** with detailed countries and cities
- **Drop a pin** by clicking the map. The country under the pin is looked up from the [geomaps API](https://github.com/EZIC13/geomaps-api)
- **Information box** with the country's name, flag, and the pin's coordinates
- **Fly to pin**: click the pin to fly the camera back to it
- **Light / dark mode**

## Tech stack
- `SvelteKit` + `Tailwind CSS`
- `shadcn-svelte` for UI components
- `mapcn-svelte` for map components
- `mode-watcher` for light/dark mode

## Getting started

### Requirements
- Node.js
- A running instance of the [geomaps-api](https://github.com/EZIC13/geomaps-api)

### Setup
```bash
npm install
```

Create a `.env` file in the project root that points at the API:

```bash
API_URL=http://localhost:8080
```

### Run
```bash
npm run dev
```

## Deployment
`geomaps-web` is hosted as a static site on AWS Amplify

## Background
geomaps is a ground-up rebuild of my college capstone, originally a Swift mobile app ([original frontend](https://github.com/EZIC13/capstone-geography), [original backend](https://github.com/EZIC13/capstone-api)).
