<script lang="ts">
	let count = $state(0);
</script>

<button
	type="button"
	class="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
	onclick={() => count++}
>
	{count} Mal geklickt
</button>
