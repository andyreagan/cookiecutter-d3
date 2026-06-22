<script>
  import { onMount } from 'svelte'
  import * as d3 from 'd3'

  // bound to the <div> below; d3 draws into it once the component mounts
  let figure

  onMount(() => {
    const mysvg = d3.select(figure).append('svg')

    mysvg.append('rect')
      .attr('height', 600)
      .attr('width', 600)
      .attr('fill', 'black')

    console.log('Finished drawing rectangle.')

    // Intentionally left on the old d3 v4 callback API, pointed at a file
    // that isn't there (public/data/ ships myfile.txt, not my-data.txt).
    // Modern d3 (v5+) returns a Promise and ignores the callback, so this
    // never logs -- that's the broken reference we fix live in the demo.
    // The fix: d3.text('data/my-data.txt').then(d => { ... });
    d3.text('data/my-data.txt', function (e, d) {
      console.log('Data loaded. Data:')
      console.log(d)
    })
  })
</script>

<div id="myfigure" bind:this={figure}></div>
