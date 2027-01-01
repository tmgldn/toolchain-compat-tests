<script lang="ts">
	let count = $state(0);
</script>

<svelte:head>
	<title>Counter</title>
</svelte:head>

<main>
	<h1>Counter</h1>
	<p>Count: {count}</p>
	<button type="button" onclick={() => count++}>Increment</button>
</main>
