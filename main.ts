import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry = `ONE-PAN CHEESY EGG-OAT SMASH
The 10-minute breakfast that eats like a fry-up for bus-fare money.

YOU NEED (1 hungry student):
- 2 eggs
- 40 g rolled oats
- 40 g grated cheese, any kind
- A fistful of frozen mixed veg
- A knob of butter or a splash of oil
- 1 tbsp yogurt
- Salt, pepper, chilli flakes

1. Melt the butter in the pan on medium, tip in the frozen veg and fry 2 minutes until the water's gone and the edges catch.
2. Crack in the eggs, scatter the oats and half the cheese on top, season like you mean it.
3. Stir once, then leave it 2 minutes so the bottom goes golden and crisp.
4. Flip it in one confident move, or just fold it in half - nobody is watching. Add the rest of the cheese, cook 1 minute more.
5. Slide it onto a plate, dollop the yogurt on top, eat standing in the kitchen like the champion you are.

PROTEIN: about 28 g per serving. TIME: 10 minutes, one pan, one fork to wash - the oats soak up the eggy, buttery bits, so the pan practically cleans itself.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`Entry is ${entry.length} characters; the gate requires 1-1000.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
