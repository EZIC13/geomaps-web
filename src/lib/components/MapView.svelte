<script lang="ts">
    import { API_URL } from "$app/env/public"
    import { Map, MapControls, type MapViewport } from "#lib/components/ui/map/index.js";
    import ThemeToggle from "#lib/components/ThemeToggle.svelte";
    import type { Country } from "#lib/models/Country.ts";

    const defaultViewport: MapViewport = {
        center: [-74.006, 40.7128], // New York City
        zoom: 11,
        bearing: 0,
        pitch: 0,
    };

    let viewport: MapViewport = $state(defaultViewport);
    let country: Country | null = $state(null);
    $inspect(country)
    const longitudeText = $derived(viewport.center[0].toFixed(3));
    const latitudeText = $derived(viewport.center[1].toFixed(3));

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
        const [longitude, latitude] = viewport.center;
        const controller = new AbortController();

        const timeout = setTimeout(async () => {
            try {
                country = await fetchCountryAt(latitude, longitude, controller.signal);
            } catch (error: unknown) {
                if (!(error instanceof DOMException && error.name === "AbortError")) {
                    console.error("Error fetching country data", error);
                }
            }
        }, 400);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        }
    });

</script>

<div class="h-screen w-screen overflow-hidden">
    <Map
        class="h-full w-full"
        center={defaultViewport.center}
        zoom={defaultViewport.zoom}
        projection={{ type: "globe" }}
        onviewportchange={(newViewport) => (viewport=newViewport)}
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
    </Map>

    <p class="bg-background absolute bottom-2 left-2 z-10 rounded p-1 font-mono text-xs">
        {longitudeText}, {latitudeText}
    </p>
</div>