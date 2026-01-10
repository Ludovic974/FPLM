
document.addEventListener("DOMContentLoaded", () => {

	const is_mobile = window.innerWidth < 815

	gsap.registerPlugin(DrawSVGPlugin)

	const intro_section = document.querySelector("#intro")
	const program_section = document.querySelector("#program")

	const mathilde = document.querySelector(".mathilde")
	const and = document.querySelector(".and")
	const ludovic = document.querySelector(".ludovic")

	const intro_text = document.querySelector(".intro-text")
	const intro_date = document.querySelector(".intro-date")
	const intro_color_text = document.querySelector(".intro-color-text")
	const intro_colors = document.querySelectorAll(".intro-color")

	const topLeftFlower = document.querySelector("#topLeftFlower")
	const middleRightFlower = document.querySelector("#middleRightFlower")
	const bottomLeftFlower = document.querySelector("#bottomLeftFlower")
	
	const nextPageBtn = document.querySelector("#nextPageBtn")

	const flower_and_intro_tl = gsap.timeline({defaults: {duration: 1, ease: "power2.out"}})
	const program_tl = gsap.timeline({defaults: {duration: 1, ease: "linear"}})

	function launch_intro_timeline(){
		flower_and_intro_tl
			.from(topLeftFlower, {
				xPercent: is_mobile ? 0 : -150,
				opacity: 0,
				rotation: "145_ccw",
			})
			.from(middleRightFlower, {
				xPercent: is_mobile ? -350 : -150,
				opacity: 0,
				rotation: "145_ccw",
			})
			.from(bottomLeftFlower, {
				xPercent: is_mobile ? 0 : -150,
				opacity: 0,
				rotation: "145_cw",
			})
			.from(mathilde, {
				opacity: 0,
				scale: 0,
				yPercent: 50,
				duration: 2
			})
			.from(and, {
				opacity: 0,
				scale: 0,
				yPercent: 50,
				duration: 0.5,
			})
			.from(ludovic, {
				opacity: 0,
				scale: 0,
				yPercent: 50,
				duration: 2
			})
			.from(intro_text, {
				opacity: 0,
			})
			.from(intro_date, {
				opacity: 0,
				transformOrigin: "center left",
				scaleX: 0,
			})
			.from(intro_color_text, {
				opacity: 0,
				yPercent: 100,
			})
			.from(intro_colors, {
				opacity: 0,
				stagger: 0.2,
				scale: 0,
				duration: 0.5,
			})
			.from(nextPageBtn, {
				opacity: 0,
				xPercent: 150,
				yPercent: 150,
				duration: 2
			})
	}

	launch_intro_timeline()

	function launch_program_timeline(){
		const program_title = document.querySelector(".program-title")
		const program_timeline_line = document.querySelector(".program-timeline__line")
		const program_timeline_item = document.querySelectorAll(".program-timeline__item")
		const program_timeline_item_svg = document.querySelectorAll(".program-timeline__item-icon-and-hour svg")
		const program_timeline_item_hour = document.querySelectorAll(".program-timeline__item-hour")
		const program_timeline_item_content = document.querySelectorAll(".program-timeline__item-content")
		const program_phone = document.querySelectorAll(".program-phone")
		
		program_tl
			.fromTo(program_title, {
				autoAlpha: 0,
				yPercent: "-100",
			}, {
				autoAlpha: 1,
				yPercent: 0,
				delay: 1
			})
			.to(program_timeline_line.querySelectorAll("circle"), {autoAlpha: 0, duration: 0})
			.to(program_timeline_line, {autoAlpha: 1, duration: 0})
			.to("#path-draw", { duration: 8, drawSVG: 0 })
			.to(program_timeline_line.querySelectorAll("circle"), {autoAlpha: 1, stagger: 2}, "<+0.5")
			.fromTo(program_timeline_item_svg, {
				xPercent: "-100",
				autoAlpha: 0,
			}, {
				xPercent: 0,
				autoAlpha: 1,
				stagger: 1.5
			}, "<")
			.fromTo(program_timeline_item_hour, {
				xPercent: 100,
				autoAlpha: 0
			},{
				xPercent: 0,
				autoAlpha: 1,
				stagger: 1.5
			}, "<+0.2")
			.fromTo(program_timeline_item_content, {
				yPercent: 100,
				autoAlpha: 0,
			}, {
				yPercent: 0,
				autoAlpha: 1,
				stagger: 1.5
			}, "<+0.4")
			.to(program_phone, {
				autoAlpha: 1,
				y: 0,
				scale: 1,
				duration: 2,
				stagger: 0.5
			})
			.to(middleRightFlower, {
				rotation: "-=30_cw",
			}, "<-0.5")
			.to(bottomLeftFlower, {
				rotation: "90_cw",
			}, "<-0.5")
	}

	nextPageBtn.addEventListener('click', () => {

		program_tl
			.to(nextPageBtn, {
				xPercent: 200
			})

		flower_and_intro_tl
			.to(intro_section, {opacity: 0, yPercent: -100, delay: 1})

		launch_program_timeline()
	})

	// launch_program_timeline()

	const wrapper = document.getElementById("petalWrapper")
	const petalSymbolId = "#petalSymbol"
	const count = 18

	// utilitaires
	const rand = (min, max) => Math.random() * (max - min) + min
	const randInt = (min, max) => Math.floor(rand(min, max + 1))

	// crée un élément <svg> utilisant le <symbol>
	function createPetalEl() {
		const svg = document.createElementNS(
			"http://www.w3.org/2000/svg",
			"svg"
		)
		svg.classList.add("petal")
		svg.setAttribute("viewBox", "0 0 64 64")
		svg.setAttribute("aria-hidden", "true")
		// utilise <use> pour réutiliser le symbol
		const use = document.createElementNS(
			"http://www.w3.org/2000/svg",
			"use"
		)
		use.setAttributeNS(
			"http://www.w3.org/1999/xlink",
			"xlink:href",
			petalSymbolId
		)
		// fallback si browser n'aime pas xlink (nouveaux navigateurs)
		use.setAttribute("href", petalSymbolId)
		svg.appendChild(use)
		return svg
	}

	// initialise les pétales
	const petals = []
	for (let i = 0; i < count; i++) {
		const el = createPetalEl()

		// random taille, opacité initiale, rotation de départ
		const scale = rand(0.6, 1.05)
		el.style.width = `${Math.round(40 * scale)}px`
		el.style.height = `${Math.round(40 * scale)}px`
		el.style.opacity = rand(0.6, 1)
		// position initiale X aléatoire (hors écran légèrement possible)
		el._startX = rand(-50, window.innerWidth + 50)
		// applique position initiale (transform)
		gsap.set(el, {
			x: el._startX,
			y: rand(-200, -50),
			rotation: rand(-30, 30),
			scale: scale,
		})

		wrapper.appendChild(el)
		petals.push(el)
	}

	// fonction qui (re)lance l'animation pour un élément
	function animatePetal(el) {
		// durée et autres paramètres randomisés
		const duration = rand(8, 18) // temps de chute
		const driftX = rand(-120, 120) // dérive horizontale pendant la chute
		const spin = rand(-600, 600) // rotation totale (deg)
		const startDelay = rand(0, 6) // délai initial pour varier les entrées
		const endY = () => window.innerHeight + 200

		// anime avec repeat: -1. A chaque répétition, on repositionne le pétale en haut avec de nouveaux param.
		gsap.to(el, {
			duration: duration,
			delay: startDelay,
			y: endY, // GSAP accepte function pour recalculer au runtime
			x: `+=${driftX}`,
			rotation: `+=${spin}`,
			ease: "none",
			repeat: -1,
			onRepeat() {
				// repositionne le pétale en haut avec de nouvelles valeurs aléatoires (pour naturel)
				const newStartX = rand(-50, window.innerWidth + 50)
				const newScale = rand(0.6, 1.05)
				// set instantanément, gsap.set gère transform properties
				gsap.set(el, {
					x: newStartX,
					y: rand(-220, -60),
					rotation: rand(-30, 30),
					scale: newScale,
					opacity: rand(0.6, 1),
				})
				// relance l'animation avec nouvelles caractéristiques : on met à jour tween en cours
				// (on peut aussi kill et recréer un tween; on garde le même tween mais gsap recalculera la
				// fonction y: endY au début du cycle suivant)
			},
		})
	}

	petals.forEach((p) => animatePetal(p))

	window.addEventListener("resize", () => {
		petals.forEach((p) => {
			// garde la position si visible, sinon recalcule légèrement
			const x = gsap.getProperty(p, "x")
			if (x > window.innerWidth + 200 || x < -200) {
				const nx = rand(-50, window.innerWidth + 50)
				gsap.set(p, { x: nx })
			}
		})
	})

})
