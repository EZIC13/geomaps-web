<script lang="ts">
    import { Map, MapControls } from "#lib/components/ui/map/index.js";
</script>

<div class="h-screen w-screen overflow-hidden">
    <Map center={[-74.006, 40.7128]} zoom={11}>
        <MapControls />
    </Map>
</div>