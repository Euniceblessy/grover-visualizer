function classicalSearch(arr, target) {
    let steps = 0;

    for (let i = 0; i < arr.length; i++) {
        steps++;
        if (arr[i] === target) {
            return steps;
        }
    }
    return steps;
}

async function run() {
    const n = parseInt(document.getElementById("size").value);
    const target = parseInt(document.getElementById("target").value);

    if (isNaN(n) || isNaN(target)) {
        alert("Please enter valid numbers");
        return;
    }

    if (target >= n) {
        alert("Target must be less than N");
        return;
    }

    // Create array
    const arr = Array.from({ length: n }, (_, i) => i);

    // Classical search
    const classicalSteps = classicalSearch(arr, target);

    try {
        const res = await fetch(`http://localhost:3001/grover?n=${n}&target=${target}`);
        const data = await res.json();

        document.getElementById("result").innerHTML = `
            <h3>Results</h3>
            <p><strong>Target:</strong> ${target}</p>
            <p><strong>Classical Steps:</strong> ${classicalSteps}</p>
            <p><strong>Quantum Found:</strong> ${data.quantum_result}</p>
            <p><strong>Success Probability:</strong> ${(data.probability * 100).toFixed(2)}%</p>
        `;

        document.getElementById("complexity").innerHTML = `
            <h3>Complexity</h3>
            <p>Classical Search: O(N)</p>
            <p>Quantum Search (Grover): O(√N)</p>
        `;
    } catch (err) {
        document.getElementById("result").innerHTML =
            "Error connecting to backend. Make sure server is running.";
    }
}