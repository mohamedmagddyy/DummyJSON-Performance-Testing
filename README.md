#  DummyJSON Performance Testing with Apache JMeter

---

##  Project Overview

This project demonstrates **real-world Performance Testing** using **Apache JMeter** on the [DummyJSON REST API](https://dummyjson.com/).

The goal is to evaluate system behavior under different load conditions to identify performance limits, bottlenecks, and stability thresholds.

###  Test Types Covered

| Test Type | Goal |
|-----------|------|
| Load Testing | Validate system behavior under normal expected load |
| Stress Testing | Push system beyond normal limits to find the breaking point |
| Spike Testing | Simulate sudden traffic bursts and observe recovery |
| Capacity Testing | Determine the maximum load the system can handle |

---

## Tools & Technologies

- **Apache JMeter** — Performance testing engine
- **DummyJSON API** — Target REST API for testing
- **JMeter HTML Dashboard** — Visual reporting
- **JTL Result Files** — Raw test output for analysis

---

##  Project Structure

``` dummyjson-performance-testing
├──  tests/
│   ├── Load_Test.jmx
│   ├── Stress_Test.jmx
│   ├── Spike_Test.jmx
│   └── Capacity_Test.jmx
├──  results/
│   ├── load_results.jtl
│   ├── stress_results.jtl
│   ├── spike_results.jtl
│   └── capacity_results.jtl
├──  reports/
│   ├── Load_Test_Report/
│   ├── Stress_Test_Report/
│   ├── Spike_Test_Report/
│   └── Capacity_Test_Report/
└── README.md
```

---

##  Test Results

###  1. Load Testing — *Normal Conditions*

> Simulates the expected number of users under regular traffic.

| Metric | Value |
|--------|-------|
| Total Requests | 3,120 |
| Error Rate | 0% |
| Avg Response Time | ~140 ms |
| APDEX Score | **0.989 (Excellent)** |

** Conclusion:** System is fully stable under normal load with excellent performance metrics.

---

###  2. Stress Testing — *Beyond Normal Load*

> Gradually increases load until the system begins to degrade.

| Metric | Value |
|--------|-------|
| Total Requests | 1,713 |
| Error Rate | 8.35% |
| APDEX Score | **0.902 (Good)** |

**Key Observations:**
- Moderate failures appear under heavy stress
- Some response time degradation detected
- System remains mostly stable but approaches its threshold

** Conclusion:** System handles moderate stress but begins degrading under sustained pressure.

---

### 3. Capacity Testing — *Maximum Load*

> Determines the absolute maximum load the system can sustain.

| Metric | Value |
|--------|-------|
| Total Requests | 30,000 |
| Error Rate | **48.48%** |
| Max Response Time | **28,000 ms** |
| Primary Error | HTTP 429 (Too Many Requests) |

**Key Issues:**
- Severe rate limiting activated (HTTP 429)
- Major system degradation under high concurrency
- Response times became unacceptable (>28 seconds)

** Conclusion:** System reaches its capacity limit under heavy traffic — not suitable for extreme concurrent loads.

---

###  4. Spike Testing — *Sudden Traffic Bursts*

> Simulates sudden, unexpected traffic surges.

| Metric | Value |
|--------|-------|
| Total Requests | 25,000 |
| Error Rate | **44.4%** |
| Max Response Time | **7,366 ms** |
| APDEX Score | **0.312 (Very Poor)** |

**Key Issues:**
- Sudden spikes caused major instability
- High response time fluctuations
- Connection resets and socket exceptions observed

** Conclusion:** System is not resilient to sudden traffic spikes — recovery time is insufficient.

---

##  Overall Performance Summary

| Test Type | Status | APDEX | Error Rate |
|-----------|--------|-------|------------|
| Load Testing | Stable | 0.989 | 0% |
| Stress Testing |  Acceptable | 0.902 | 8.35% |
| Spike Testing |  Unstable | 0.312 | 44.4% |
| Capacity Testing |Limit Reached | N/A | 48.48% |

---

##  Key Insights

- System performs **excellently** under normal load conditions
- Performance begins **degrading** at moderate-to-high concurrency
-  **HTTP 429 (Rate Limiting)** is the primary bottleneck at scale
- Spike traffic causes **connection saturation** and socket failures
-  The system is suitable for **production** under normal load but **needs optimization** for high-concurrency or burst scenarios

---

##  Error Analysis

### Most Common Errors

| Error | Cause |
|-------|-------|
| `HTTP 429 Too Many Requests` | Server-side rate throttling |
| `Connection Reset` | Connection pool exhaustion |
| `No HTTP Response` | Request timeout |
| `Socket Exception` | Network-level connection failure |

##  Live Performance Reports

View the generated Apache JMeter HTML dashboards online:

- [Load Test Report](https://mohamedmagddyy.github.io/DummyJSON-Performance-Testing/reports/Load_Test/)
- [Stress Test Report](https://mohamedmagddyy.github.io/DummyJSON-Performance-Testing/reports/Stress_Test/)
- [Spike Test Report](https://mohamedmagddyy.github.io/DummyJSON-Performance-Testing/reports/Spike_Test/)
- [Capacity Test Report](https://mohamedmagddyy.github.io/DummyJSON-Performance-Testing/reports/Capacity_Test/)

> These reports were generated using Apache JMeter's HTML Dashboard feature and provide detailed metrics including APDEX, throughput, response times, and error analysis.


