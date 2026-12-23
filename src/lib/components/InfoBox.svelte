<script lang="ts">
    import { Card, CardContent, CardHeader, CardTitle } from "#lib/components/ui/card/index.js";
    import type { Country } from "#lib/models/Country.ts";
    import { Spinner } from "#lib/components/ui/spinner/index.js";

    type Props = {
        country: Country | null;
        pin: { lng: number; lat: number };
        loading: boolean;
    };

    let { country, pin, loading }: Props = $props();

    const viewportStats = $derived([
        { label: "Longitude", value: pin.lng.toFixed(3) },
        { label: "Latitude", value: pin.lat.toFixed(3) },
    ]);
</script>

<Card class="absolute top-2 left-2 z-10 w-64 shadow-md">
    <CardHeader>
        <CardTitle>
            <div class="flex min-h-5 items-center justify-between">
                {#if loading}
                    <Spinner class="mx-auto" />
                {:else if country}
                    <span class="text-sm font-medium">{country.countryName}</span>
                    <img src={country.flagUrl} alt={`${country.countryName} flag`} class="h-4 w-auto" />
                {:else}
                    <span class="text-sm text-muted-foreground">No Country Found</span>
                {/if}
            </div>
        </CardTitle>
    </CardHeader>
    <CardContent>
        <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 font-mono text-xs">
            {#each viewportStats as viewportStat}
                <dt class="text-muted-foreground">{viewportStat.label}</dt>
                <dd class="text-right">{viewportStat.value}</dd>
            {/each}
        </dl>
    </CardContent>
</Card>
