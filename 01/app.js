import { readFile } from "node:fs/promises";

async function get3top(filepath) {
	const content = await readFile(filepath, "utf-8");
	const counts = new Map();

	for (const line of content.split(/\r?\n/)) {
		const id = line.trim();
		if (id) {
			counts.set(id, (counts.get(id) || 0) +1);
		}
	}
	
	return [...counts.entries()]
		.sort((a,b) => b[1] - a[1])
		.slice(0,3)
		.map((id,count) =>({ id, count }));
}

const top3ids = await get3top("./01/input-ids.txt");

let result = 1;
for (let i = 0; i < top3ids.length; i++) {
    result = result * top3ids[i].id[0];
}

async function get3least(filepath) {
	const content = await readFile(filepath, "utf-8");
	const counts = new Map();

	for (const line of content.split(/\r?\n/)) {
		const id = line.trim();
		if (id) {
			counts.set(id, (counts.get(id) || 0) +1);
		}
	}
	
	return [...counts.entries()]
		.sort((a,b) => a[1] - b[1])
		.slice(0,3)
		.map((id,count) =>({ id, count }));
}

const least3ids = await get3least("./01/input-ids.txt");

let result2 = 1;
for (let i = 0; i < least3ids.length; i++) {
    result2 = result2 * least3ids[i].id[0];
}
console.log(result);
console.log(result2);