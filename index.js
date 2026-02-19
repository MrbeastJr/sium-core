/**
 * @module SiumCore
 * @description The Universal Coefficient of Systemic Friction.
 * Computes the inevitable loss between theoretical models and empirical reality.
 */

class Sium {
    /**
     * The Core Sium Equation.
     * Calculates the friction coefficient (S) of any system.
     * @param {number} theoretical - The perfect, projected value (must be > 0).
     * @param {number} actual - The real-world, empirical value achieved.
     * @returns {number} The Sium coefficient (between 0 and 1).
     */
    static calculate(theoretical, actual) {
        if (theoretical <= 0) {
            throw new Error("Syntax Error: Theoretical value must be greater than zero to compute Sium.");
        }
        
        const siumValue = (theoretical - actual) / theoretical;

        // The Axiom of Reality check: Sium cannot be negative in a closed system.
        return Math.max(0, siumValue); 
    }

    /**
     * Predicts the actual yield of a future deployment based on a known Sium factor.
     * Use this for scaling projections.
     * @param {number} theoreticalYield - The projected future value (e.g., 2250 units).
     * @param {number} siumCoefficient - The known Sium factor (e.g., 0.02).
     * @returns {number} The realistic yield after friction is applied.
     */
    static forecastReality(theoreticalYield, siumCoefficient) {
        if (siumCoefficient < 0 || siumCoefficient >= 1) {
            throw new Error("Axiom Violation: Sium coefficient must be between 0 and 0.99.");
        }
        return theoreticalYield - (theoreticalYield * siumCoefficient);
    }
}

// ==========================================
// 📦 DOMAIN-SPECIFIC EXTENSIONS
// ==========================================

export class EconomicSium extends Sium {
    /**
     * Calculates the Sium factor of a credit facility (The Default Rate).
     * @param {number} projectedRepayment - Total expected capital.
     * @param {number} actualRepayment - Capital actually recovered.
     * @returns {number} Sium (Financial Friction)
     */
    static getCreditRisk(projectedRepayment, actualRepayment) {
        const s = this.calculate(projectedRepayment, actualRepayment);
        console.log(`[Financial Engine] Credit Sium Coefficient: ${s.toFixed(4)}`);
        return s;
    }
}

export class DevSium extends Sium {
    /**
     * Calculates the Sium factor of network latency or cognitive drag.
     * @param {number} expectedPingMs - Theoretical optimal response time.
     * @param {number} actualPingMs - Actual recorded response time.
     * @returns {number} Sium (Computational Friction)
     */
    static getNetworkLatency(expectedPingMs, actualPingMs) {
        const s = this.calculate(expectedPingMs, actualPingMs);
        console.log(`[Kernel Latency] Network Sium Coefficient: ${s.toFixed(4)}`);
        return s;
    }
}

export default Sium;