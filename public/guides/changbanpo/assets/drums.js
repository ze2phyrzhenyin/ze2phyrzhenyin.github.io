// src/锣鼓.js
var e = {
	仓: [
		[
			"大锣",
			1.5,
			3.5
		],
		[
			"小锣",
			.5,
			1.4
		],
		[
			"铙钹",
			.6,
			1.6
		]
	],
	顷: [
		[
			"大锣",
			.6,
			2.2
		],
		[
			"小锣",
			.2,
			.8
		],
		[
			"铙钹",
			.25,
			.8
		]
	],
	才: [[
		"铙钹",
		.9,
		.5
	], [
		"小锣",
		.25,
		.5
	]],
	台: [[
		"小锣",
		.8,
		.9
	]],
	七: [[
		"铙钹",
		.5,
		.35
	]],
	令: [[
		"小锣",
		.4,
		.4
	]],
	大: [[
		"板鼓",
		.9,
		.3
	]],
	巴: [[
		"板鼓",
		1.1,
		.3
	]],
	嘟: [
		[
			"板鼓",
			.5,
			.12
		],
		[
			"板鼓",
			.45,
			.12,
			.06
		],
		[
			"板鼓",
			.5,
			.12,
			.12
		]
	]
}, t = {
	四击头: {
		拍: .3,
		谱: [
			["大", 1],
			["台", 1],
			["仓", 3],
			["仓", 1],
			["七", 1],
			["台", 1],
			["仓", 1],
			["令", .5],
			["七", .5],
			["台", 1],
			["仓", 4]
		]
	},
	急急风: {
		拍: .15,
		谱: [
			["巴", 2],
			["巴", 1],
			["嘟", 1],
			...Array(8).fill([["仓", 1], ["才", 1]]).flat(),
			["仓", 1],
			["仓", 1],
			["仓", 1],
			["才", 1],
			["仓", 6]
		]
	},
	乱锤: {
		拍: .3,
		谱: [
			["大", .7],
			["大", .7],
			["巴", .7],
			["台", .7],
			...[
				2,
				1.8,
				1.6,
				1.45,
				1.3,
				1.2,
				1.1,
				1,
				.92,
				.85,
				.78,
				.72,
				.68,
				.64,
				.6,
				.58,
				.56,
				.55
			].map((e) => ["仓", e]),
			["才", .8],
			["仓", 5]
		]
	}
};
function n(n, r, i = 1, a = 1) {
	let o = t[n], s = 0;
	for (let [t, n] of o.谱) {
		for (let [n, a, o, c = 0] of e[t]) r(n, a * i, o, s + c);
		s += n * o.拍 / a;
	}
	return s;
}
// src/敲.js
function r(e) {
	let r = new (window.AudioContext || window.webkitAudioContext)(), i = {
		大锣: "daluo",
		小锣: "xiaoluo",
		铙钹: "naobo",
		板鼓: "bangu"
	}, a = {}, o = r.createGain();
	o.gain.value = .8, o.connect(r.destination);
	let s = Promise.all(Object.entries(i).map(async ([t, n]) => {
		a[t] = await r.decodeAudioData(await (await fetch(`${e}../vr/s/${n}.mp3`)).arrayBuffer());
	})), c = [], l = [], u = (e, t, n, i = 0) => {
		let s = r.createBufferSource(), l = r.createGain(), u = r.currentTime + i;
		s.buffer = a[e], l.gain.setValueAtTime(t, u), l.gain.setValueAtTime(t, u + n * .7), l.gain.linearRampToValueAtTime(0, u + n), s.connect(l).connect(o), s.start(u, 0, n + .05), c.push(s);
	}, d = () => {
		c.forEach((e) => {
			try {
				e.stop();
			} catch {}
		}), c = [], l.forEach(clearTimeout), l = [];
	};
	return {
		patterns: t,
		stop: d,
		async one(e) {
			await r.resume(), await s, d(), u(e, 1, 3);
		},
		async play(e, i, a) {
			await r.resume(), await s, d();
			let o = 0;
			t[e].谱.forEach(([n, r], a) => {
				l.push(setTimeout(() => i(a, n), o * 1e3)), o += r * t[e].拍;
			});
			let c = n(e, u, .8);
			l.push(setTimeout(a, c * 1e3));
		}
	};
}
var i = Object.fromEntries(Object.entries(t).map(([e, t]) => [e, t.谱.map((e) => e[0])]));
export { r as drums, i as score };
