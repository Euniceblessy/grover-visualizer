from qiskit import QuantumCircuit
from qiskit_aer import Aer
from qiskit.compiler import transpile
import sys
import math

# Inputs
N = int(sys.argv[1])
target = int(sys.argv[2])

# Ensure N is power of 2
n = int(math.log2(N))

qc = QuantumCircuit(n, n)

# 1️⃣ Superposition
qc.h(range(n))

# 2️⃣ Oracle (mark target)
for i in range(n):
    if ((target >> i) & 1) == 0:
        qc.x(i)

qc.h(n - 1)
qc.mcx(list(range(n - 1)), n - 1)
qc.h(n - 1)

for i in range(n):
    if ((target >> i) & 1) == 0:
        qc.x(i)

# 3️⃣ Diffusion operator
qc.h(range(n))
qc.x(range(n))

qc.h(n - 1)
qc.mcx(list(range(n - 1)), n - 1)
qc.h(n - 1)

qc.x(range(n))
qc.h(range(n))

# 4️⃣ Measurement
qc.measure(range(n), range(n))

# Simulator
simulator = Aer.get_backend('aer_simulator')
compiled = transpile(qc, simulator)

# Run multiple shots for probability
shots = 1024
result = simulator.run(compiled, shots=shots).result()
counts = result.get_counts()

# Most probable result
most_common = max(counts, key=counts.get)
found = int(most_common, 2)

# Probability
probability = counts[most_common] / shots

# Output
print(f"{found},{probability}")