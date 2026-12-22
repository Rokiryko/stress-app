# 2D Stress and Strain Rosette Analysis

A web application for plane stress transformation and strain rosette analysis, with an interactive Mohr's circle and rotated stress element. Built with HTML, CSS and JavaScript (no libraries).

**Live app:** https://rokiryko.github.io/stress-app/

## Files
| File | Purpose |
|---|---|
| `index.html` | Page layout and inputs |
| `style.css` | Appearance |
| `stress.js` | Stress transformation equations |
| `rosette.js` | Rosette and Hooke's law equations |
| `plots.js` | Mohr's circle and stress element drawings |
| `main.js` | Reads inputs and displays results |

To run locally, open `index.html` in a browser.

## Sign conventions and units
- Tensile normal stress and strain are positive.
- Angles are measured counterclockwise from the x-axis.
- Positive τxy acts in the +y direction on the +x face.
- Mohr's circle: σ is positive to the right and τ positive **downward**. A rotation θ of the element is 2θ on the circle, in the same direction. X = (σx, τxy), Y = (σy, −τxy).
- Stress in MPa, strain in microstrain (µε), E in GPa, angles in degrees.

## Equations

### Plane stress
- σavg = (σx + σy)/2
- R = √[((σx − σy)/2)² + τxy²]
- σ1,2 = σavg ± R
- θp1 = ½ atan2(2τxy, σx − σy); θp2 is 90° from θp1
- τmax (in-plane) = R, on the plane θs = θp1 − 45°
- σθ = σavg + ((σx − σy)/2) cos 2θ + τxy sin 2θ
- τθ = −((σx − σy)/2) sin 2θ + τxy cos 2θ

### Strain rosettes
Each gauge reads ε(θ) = εx cos²θ + εy sin²θ + γxy sin θ cos θ.

| Rosette | εx | εy | γxy |
|---|---|---|---|
| Rectangular (0°, 45°, 90°) | εa | εc | 2εb − εa − εc |
| Delta (0°, 60°, 120°) | εa | (2εb + 2εc − εa)/3 | 2(εb − εc)/√3 |

- ε1,2 = (εx + εy)/2 ± √[((εx − εy)/2)² + (γxy/2)²]
- θp1 = ½ atan2(γxy, εx − εy)
- σ1 = E(ε1 + νε2)/(1 − ν²); σ2 = E(ε2 + νε1)/(1 − ν²)

## Assumptions
- Isotropic, linear elastic material in plane stress (σz = 0).
- γxy is the engineering shear strain.
- The maximum shear reported is the in-plane value, not the absolute maximum in three dimensions.
- No correction is made for gauge transverse sensitivity or temperature.

## Validation

### Stress case 1: σx = 100, σy = 20, τxy = 30, θ = 30°
| Quantity | Hand calculation | Application |
|---|---|---|
| σ1, σ2 (MPa) | 110, 10 | 110.00, 10.00 |
| θp1 | 18.43° | 18.43° |
| τmax (MPa), θs | 50, −26.57° | 50.00, −26.57° |
| σθ, τθ (MPa) | 105.98, −19.64 | 105.98, −19.64 |

### Stress case 2: σx = 20, σy = 80, τxy = −40, θ = 45°
| Quantity | Hand calculation | Application |
|---|---|---|
| σ1, σ2 (MPa) | 100, 0 | 100.00, 0.00 |
| θp1 | −63.43° | −63.43° |
| τmax (MPa), θs | 50, −108.43° | 50.00, −108.43° |
| σθ, τθ (MPa) | 10, 30 | 10.00, 30.00 |

### Rectangular rosette: εa = 400, εb = 300, εc = −100 µε, E = 200 GPa, ν = 0.3
| Quantity | Hand calculation | Application |
|---|---|---|
| εx, εy, γxy (µε) | 400, −100, 300 | 400.00, −100.00, 300.00 |
| ε1, ε2 (µε) | 441.55, −141.55 | 441.55, −141.55 |
| θp1 | 15.48° | 15.48° |
| σ1, σ2 (MPa) | 87.71, −2.00 | 87.71, −2.00 |

### Delta rosette: εa = 400, εb = −200, εc = 100 µε, E = 200 GPa, ν = 0.3
| Quantity | Hand calculation | Application |
|---|---|---|
| εx, εy, γxy (µε) | 400, −200, −346.41 | 400.00, −200.00, −346.41 |
| ε1, ε2 (µε) | 446.41, −246.41 | 446.41, −246.41 |
| θp1 | −15.00° | −15.00° |
| σ1, σ2 (MPa) | 81.87, −24.72 | 81.87, −24.72 |
