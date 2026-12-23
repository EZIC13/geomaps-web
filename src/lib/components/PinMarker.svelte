<script lang="ts">
    import { MapMarker, MarkerContent, useMap } from "#lib/components/ui/map/index.js";

    let { pin }: { pin: { lng: number; lat: number } } = $props();

    const mapState = useMap();

    function flyToPin(e: MouseEvent) {
        e.stopPropagation(); // keep the click on the pin so the map doesn't drop a new one
        mapState.map?.flyTo({ center: [pin.lng, pin.lat], zoom: 11 });
    }
</script>

<MapMarker longitude={pin.lng} latitude={pin.lat} onclick={flyToPin}>
    <MarkerContent />
</MapMarker>
