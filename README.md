# 🛡️ Hushh Smart Consent: Autonomous Data Vault

**Winner / Entry for the Hushh Hackathon**

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)

## 🚨 The Problem: Consent Fatigue & Data Hoarding
Today’s internet forces users into a binary choice: click **"Accept All"** and surrender highly personal data, or be denied access to the app. Companies like Uber, TikTok, and Instagram hide aggressive data harvesting (like continuous location tracking and shadow-profiling via contact lists) behind massive Walls of Text that nobody reads.

## 💡 The Solution: An AI-Powered Data Interceptor
**Smart Consent** is an autonomous digital gatekeeper built for the Hushh ecosystem. Instead of you reading privacy policies, our AI intercepts the data request, analyzes the app’s true intentions, and **negotiates the terms of service on your behalf based on your privacy Persona.**

It transforms users from passive victims of data scraping into active, empowered owners of their digital footprint.

---

## 🚀 The Hackathon Demo (The Uber Scenario)
This prototype demonstrates a high-stakes real-world interception. 

1. **The Intercept:** The user attempts to connect **Uber**.
2. **The Request:** Uber requests *Profile*, *Live GPS Location*, and *Contacts/Address Book*.
3. **The AI Negotiation (Balanced Mode):**
   - ✅ **Allows** Profile & Identity (Required for Rider Safety).
   - 🕒 **Limits** Live GPS to "Ride Duration" only (Blocking 24/7 background tracking).
   - 🔴 **Blocks** Contacts & Address Book.
4. **The Rationale:** The Hushh AI explains *why*—exposing that uploading Contacts forces the data of hundreds of non-consenting friends into Uber’s systems.

---

## 🛠 Tech Stack & Architecture
* **Frontend:** React Native (Expo framework) for cross-platform iOS & Android execution.
* **Navigation:** `@react-navigation/native-stack` for fluid, native-feeling screen transitions.
* **UI/UX:** Custom-built "Platinum Vault" design system. No generic component libraries used; strictly native `StyleSheet` styling tailored for a premium FinTech/Security aesthetic.
* **Backend Engine (Simulated for Demo):** The `MockApi.js` simulates the natural latency of an LLM evaluating JSON payloads and enforcing active privacy personas (Strict / Balanced / Open).

## 📱 How to Run the App Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/narendramohan05/hushh-hakathon-project.git
   cd hushh-hakathon-project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Scan the QR code with the **Expo Go** app on your iPhone or Android device, or press `a` to open in an Android Emulator / `i` for iOS Simulator.

---
> *Built pushing the boundaries of user-centric data architectures for the Hushh AI hackathon.*
