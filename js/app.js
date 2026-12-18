const form = document.querySelector("#planner-form");
const emptyState = document.querySelector("#empty-state");
const routineContainer = document.querySelector("#routine");

const levelNames = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced"
};

const focusNames = {
    technique: "Technique",
    turns: "Turns",
    jumps: "Jumps",
    artistry: "Artistry"
};

const exercises = {
    warmup: {
        beginner: ["Gentle mobility", "Warm the ankles, hips, spine, and shoulders with controlled movement."],
        intermediate: ["Dynamic warm-up", "Mobilize the ankles, hips, spine, and shoulders; finish with light rises."],
        advanced: ["Dynamic activation", "Mobilize the full body, then activate the feet, turnout muscles, and core."]
    },
    barre: {
        beginner: ["Foundational barre", "Practice pliés, tendus, dégagés, and relevés with careful alignment."],
        intermediate: ["Progressive barre", "Move through pliés, tendus, dégagés, rond de jambe, and fondu."],
        advanced: ["Condensed advanced barre", "Combine battement patterns, fondus, frappés, développés, and grand battements."]
    },
    center: {
        beginner: ["Center foundations", "Practice port de bras, transfers of weight, and balances in simple positions."],
        intermediate: ["Center combination", "Connect adagio, directional changes, and sustained balances away from the barre."],
        advanced: ["Center coordination", "Combine adagio, extensions, épaulement, and transitions through complex phrases."]
    },
    technique: {
        beginner: ["Placement workshop", "Repeat tendus and balances slowly, checking the alignment of the hips, knees, and feet."],
        intermediate: ["Precision workshop", "Refine turnout, supporting-side control, and clean transitions in a short combination."],
        advanced: ["Technical refinement", "Use a demanding phrase to refine placement, coordination, and efficient transitions."]
    },
    turns: {
        beginner: ["Turn preparation", "Practice spotting, quarter turns, and retiré balances before controlled single turns."],
        intermediate: ["Pirouette study", "Alternate clean preparations, single and double pirouettes, and balanced finishes."],
        advanced: ["Advanced turns", "Work varied pirouette positions, directional changes, and turns connected to choreography."]
    },
    jumps: {
        beginner: ["Small jumps", "Practice sautés and changements with aligned takeoffs and quiet landings."],
        intermediate: ["Allegro practice", "Combine échappés, assemblés, jetés, and traveling jumps with clear rhythm."],
        advanced: ["Layered allegro", "Build from batterie and directional petit allegro into powerful traveling jumps."]
    },
    artistry: {
        beginner: ["Musical movement", "Repeat a simple phrase while changing dynamics, focus, and use of the arms."],
        intermediate: ["Artistry study", "Dance a short phrase with intentional musical accents, épaulement, and breath."],
        advanced: ["Performance practice", "Develop a phrase through musical interpretation, projection, texture, and character."]
    },
    cooldown: {
        beginner: ["Cool down", "Slow the breathing and gently stretch the calves, hips, hamstrings, and back."],
        intermediate: ["Cool down and reflect", "Stretch major muscle groups and note one correction to carry into the next class."],
        advanced: ["Recovery and reflection", "Lower the heart rate, release major muscle groups, and record one technical goal."]
    }
};

function allocateMinutes(total) {
    const ratios = [0.12, 0.28, 0.18, 0.32, 0.10];
    const exact = ratios.map(ratio => ratio * total);
    const minutes = exact.map(value => Math.floor(value));
    let remainder = total - minutes.reduce((sum, value) => sum + value, 0);

    exact
        .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
        .sort((a, b) => b.fraction - a.fraction)
        .forEach(item => {
            if (remainder > 0) {
                minutes[item.index] += 1;
                remainder -= 1;
            }
        });

    return minutes;
}

function routineItem(minutes, exercise) {
    return `
        <li class="routine-item">
            <div class="minutes"><strong>${minutes}</strong> min</div>
            <div>
                <h3>${exercise[0]}</h3>
                <p>${exercise[1]}</p>
            </div>
        </li>`;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(form);
    const level = data.get("level");
    const focus = data.get("focus");
    const duration = Number(data.get("duration"));
    const minutes = allocateMinutes(duration);
    const plan = [
        [minutes[0], exercises.warmup[level]],
        [minutes[1], exercises.barre[level]],
        [minutes[2], exercises.center[level]],
        [minutes[3], exercises[focus][level]],
        [minutes[4], exercises.cooldown[level]]
    ];

    routineContainer.innerHTML = `
        <div class="routine-heading">
            <div>
                <p class="step-label">Your custom plan</p>
                <h2 tabindex="-1">${focusNames[focus]} session</h2>
                <p>${levelNames[level]} level · ${plan.length} practice blocks</p>
            </div>
            <div class="time-badge">${duration} min</div>
        </div>
        <ol class="routine-list">
            ${plan.map(item => routineItem(item[0], item[1])).join("")}
        </ol>
        <p class="routine-note"><strong>Practice cue:</strong> Quality matters more than quantity. Pause when your alignment or control begins to fade.</p>`;

    emptyState.hidden = true;
    routineContainer.hidden = false;
    routineContainer.querySelector("h2").focus?.();
});
