<script lang="ts">
    import type * as MapLibreGL from "maplibre-gl";
    import { useMap } from "#lib/components/ui/map/index.js";

    let { onclick }: { onclick: (lngLat: { lng: number; lat: number }) => void } = $props();

    const mapState = useMap();

    $effect(() => {
        const map = mapState.map;
        if (!map) return;

        const handleClick = (e: MapLibreGL.MapMouseEvent) => onclick(e.lngLat.wrap());
        map.on("click", handleClick);

        // Runs when the component is removed: stop listening
        return () => map.off("click", handleClick);
    });
</script>
