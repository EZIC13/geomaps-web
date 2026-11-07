<script lang="ts">
    import { Map, MapControls, type MapViewport } from "#lib/components/ui/map/index.js";
    import ThemeToggle from "#lib/components/ThemeToggle.svelte";

    const defaultViewport: MapViewport = {
        center: [-74.006, 40.7128], // New York City
        zoom: 11,
        bearing: 0,
        pitch: 0,
    };

    let viewport: MapViewport = $state(defaultViewport);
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
        {viewport.center[0].toFixed(3)}, {viewport.center[1].toFixed(3)}
    </p>
</div>