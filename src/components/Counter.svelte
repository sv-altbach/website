<script lang="ts">
	let count = $state(0);
</script>

<button
	type="button"
	class="bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90"
	onclick={() => count++}
>
	{count} Mal geklickt
</button>
