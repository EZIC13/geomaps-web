<script lang="ts">
    import { Card, CardContent, CardHeader, CardTitle } from "#lib/components/ui/card/index.js";
    import type { MapViewport } from "#lib/components/ui/map/index.js";
    import type { Country } from "#lib/models/Country.ts";

    type Props = {
        viewport: MapViewport;
        country: Country;
    };

    type ViewportStat = {
        label: string;
        value: string;
    };

    let { viewport, country }: Props = $props();

    const viewportStats: ViewportStat[] = $derived([
        { label: "Longitude", value: viewport.center[0].toFixed(3) },
        { label: "Latitude", value: viewport.center[1].toFixed(3) },
    ]);
</script>

<Card class="absolute top-2 left-2 z-10 w-64 shadow-md">
    <CardHeader>
        <CardTitle>
            <div class="flex justify-between">
                <span class="text-sm font-medium">{country.countryName}</span>
                <img src={country.flagUrl} alt={`${country.countryName} flag`} class="h-4 w-auto" />
            </div>
        </CardTitle>
    </CardHeader>
    <CardContent>
        <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 font-mono text-xs">
            {#each viewportStats as viewportStat (viewportStat.label)}
                <dt class="text-muted-foreground">{viewportStat.label}</dt>
                <dd class="text-right">{viewportStat.value}</dd>
            {/each}
        </dl>
    </CardContent>
</Card>