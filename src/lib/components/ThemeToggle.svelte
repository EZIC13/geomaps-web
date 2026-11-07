<script lang="ts">
    import Moon from "@lucide/svelte/icons/moon";
    import Sun from "@lucide/svelte/icons/sun";
    import { mode, toggleMode } from "mode-watcher";
    import { Button } from "#lib/components/ui/button/index.js";
</script>

<!-- Same look as the zoom/compass buttons below it: a bordered box with a shadow. -->
<div class="border-border bg-background flex overflow-hidden rounded-md border shadow-sm">
    <Button
        variant="ghost"
        size="icon"
        aria-label={`Switch to ${mode.current === "dark" ? "light" : "dark"} mode`}
        onclick={toggleMode}
        class="rounded-none"
    >
        {#if mode.current === "dark"}
            <Sun />
        {:else}
            <Moon />
        {/if}
    </Button>
</div>