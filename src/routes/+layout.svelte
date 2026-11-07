<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { ModeWatcher } from 'mode-watcher';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!--
	Puts class="dark" or class="light" on <html> and remembers the choice in localStorage.
	The map reads that class to choose dark or light map tiles. "light" has to be set
	explicitly, because without it the map falls back to the OS setting.
-->
<ModeWatcher lightClassNames={['light']} />

{@render children()}
