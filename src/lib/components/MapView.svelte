<script lang="ts">
    import { Map, MapControls } from "#lib/components/ui/map/index.js";
    import ThemeToggle from "#lib/components/ThemeToggle.svelte";
</script>

<div class="h-screen w-screen overflow-hidden">
    <!-- projection: "globe" for a 3D globe, "mercator" or "map" for a flat map -->
    <Map
        class="h-full w-full"
        center={[-74.006, 40.7128]}
        zoom={11}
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
    </Map>
</div>