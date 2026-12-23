<script lang="ts">
    import { API_URL } from "$app/env/public"
    import { Map, MapControls, MapMarker, MarkerContent, type MapViewport } from "#lib/components/ui/map/index.js";
    import ThemeToggle from "#lib/components/ThemeToggle.svelte";
    import InfoBox from "#lib/components/InfoBox.svelte";
    import type { Country } from "#lib/models/Country.ts";
    import MapClick from "./MapClick.svelte";

    const defaultViewport: MapViewport = {
        center: [-74.006, 40.7128], // New York City
        zoom: 11,
        bearing: 0,
        pitch: 0,
    };

    let country: Country | null = $state(null);
    let pin: { lng: number; lat: number } | null = $state(null);
    let loading: boolean = $state(false);

    async function fetchCountryAt(latitude: number, longitude: number, signal: AbortSignal) {
        const response = await fetch(`${API_URL}/countries/at?latitude=${latitude}&longitude=${longitude}`, { signal });
        if (response.status === 404) return null;
        if (!response.ok) {
            console.error(`HTTP Response ${response.status} for ${response.url}: ${response.statusText}`);
            return null;
        }
        return (await response.json()) as Country;
    }

    $effect(() => {
        if (!pin) return;

        const { lat, lng } = pin;
        const controller = new AbortController();
        loading = true;

        fetchCountryAt(lat, lng, controller.signal)
          .then((result) => {
            country = result;
            loading = false;
          })
          .catch((error: unknown) => {
            if (!(error instanceof DOMException && error.name === "AbortError")) {
                console.error("Error fetching country data", error);
                loading = false;
            }
          });

        return () => controller.abort();
    });

</script>

<div class="h-screen w-screen overflow-hidden">
    <Map
        class="h-full w-full"
        center={defaultViewport.center}
        zoom={defaultViewport.zoom}
        projection={{ type: "globe" }}
    >
        <div class="absolute top-2 right-2 z-10 flex flex-col gap-1.5">
            <ThemeToggle />
            <MapControls
                class="static"
                showZoom={true}
                showCompass={true}
                showLocate={false}
                showFullscreen={false}
            />
        </div>

        <MapClick onclick={(lngLat) => (pin = lngLat)} />

        {#if pin}
            <MapMarker
                longitude={pin.lng}
                latitude={pin.lat}
                draggable={false}
                ondragend={(lngLat) => (pin = lngLat)}
            >
                <MarkerContent />
            </MapMarker>
        {/if}
    </Map>

    {#if pin}
        <InfoBox {country} {pin} {loading} />
    {/if}
</div>
