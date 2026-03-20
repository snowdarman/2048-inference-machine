# Automatic Inference Machine

— Evaluation-driven 2048 Player —

## Overview

Automatic Inference Machine is a 2048-based observation tool that selects moves using a heuristic evaluation function.

This is **not a learning AI**.
Instead, it demonstrates how simple weighted parameters can drive decision-making behavior.

Users can adjust parameters in real time and observe how the system's strategy changes.

![Screen shot](Screenshot.png)

---

## Features

* 🎮 2048-based game environment
* ⚙️ Real-time parameter tuning
* 👁️ Behavior observation tool
* 🧠 Heuristic-based decision making

---

## Parameters

The system evaluates board states using the following weighted factors:

| Parameter    | Description                         | Default |
| ------------ | ----------------------------------- | ------- |
| empty        | Number of empty tiles               | 300     |
| monotonicity | Smoothness / ordered tile structure | 10      |
| maxTile      | Highest tile value                  | 1000    |

---

## Evaluation Function

The decision is made by scoring each possible move:

```
score =
    emptyTiles * emptyWeight +
    monotonicity * monoWeight +
    maxTile * maxTileWeight
```

The move with the highest score is selected.

---

## Concept

Rather than calling it "AI", this project is intentionally named:

> **Automatic Inference Machine**

The focus is on:

* Transparency of decision-making
* Parameter-driven behavior
* Observability over complexity

---

## Demo

👉 (Add your deployed URL here)

---

## How to Use

1. Open the application in a browser
2. Adjust parameters using the control panel
3. Observe how the move selection changes
4. Explore different strategies

---

## Future Improvements

* Move evaluation visualization
* Decision log output
* Performance statistics (win rate, max tile reach)
* Parameter presets

---

## License

MIT License

---

## Author

Toshiaki Shioya
