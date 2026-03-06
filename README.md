# ML Algorithms Visualizer Guide 🧠✨

An interactive, premium educational platform designed to build intuition for Machine Learning algorithms through visualization, rather than just memorizing formulas. 

[👉 View Live Demo](#) *(Add deployed link here)*

![Project Banner](https://via.placeholder.com/1000x400/faf9f6/0f172a?text=ML+Visual+Explorer)

## 💡 The Vision
Machine learning is inherently geometric and visual, yet it is often taught purely through dry mathematical equations. **ML Visual Explorer** serves as an interactive textbook where you can literally play with the math. 

Watch decision trees grow, dynamically draw support vector margins, and actively rotate projection lines in PCA to find maximum variance. 

## 🚀 Key Features

*   **19 Fully Visualized Algorithms:** Covering everything from basic Regression to advanced Tree Ensembles and Clustering.
*   **Interactive Sandboxes:** Custom-built interactive React/Recharts visualizations for every concept.
    *   *Example:* Drag the slope/intercept sliders in Linear Regression to manually minimize Mean Squared Error.
    *   *Example:* Slide the $K$ value in KNN to watch the classification boundary shift in real-time.
*   **Premium Aesthetic:** Designed to feel like a high-end academic textbook with clean typography, light themes, and $KaTeX$ powered mathematical rendering.
*   **Global Command Search:** Press `Cmd + K` (or `Ctrl + K`) from anywhere to instantly search and jump to algorithms or concepts.
*   **Performance & Polish:** Framer Motion powered page transitions, micro-animations, and un-intrusive UI elements.

## 📚 Curriculum Covered

### 1. Regression
*   Linear Regression
*   Ridge Regression (L2)
*   Lasso Regression (L1)
*   Elastic Net

### 2. Classification
*   Logistic Regression
*   Softmax Regression
*   Perceptron
*   Naive Bayes 
*   K-Nearest Neighbors (KNN)
*   Support Vector Machines (SVM)

### 3. Tree-Based Models
*   Decision Trees
*   Random Forest
*   Gradient Boosting
*   AdaBoost
*   XGBoost
*   LightGBM

### 4. Clustering & Dimensionality
*   K-Means Clustering
*   Hierarchical Clustering
*   DBSCAN
*   Gaussian Mixture Models (GMM)
*   Principal Component Analysis (PCA)

## 🛠️ Tech Stack

*   **Framework:** [React 18](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
*   **Routing:** [React Router v6](https://reactrouter.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Charts & Dataviz:** [Recharts](https://recharts.org/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Math Rendering:** [KaTeX](https://katex.org/) (`react-katex`)

## 💻 Getting Started (Local Development)

To run this project locally, simply clone the repository and run the development server:

```bash
# 1. Clone the repository
git clone https://github.com/Vedant159357/ML-algorithms-visualizer-guide.git

# 2. Navigate to the directory
cd ML-algorithms-visualizer-guide

# 3. Install dependencies
npm install

# 4. Start the Vite development server
npm run dev
```

Navigate to `http://localhost:5173` in your browser to start exploring.

## 🤝 Contributing
Contributions are essentially welcome! If you want to add a new algorithm, improve an existing visualization, or fix a typo:
1. Fork the repo
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

---
*Designed & built with ☕ by [Vedant](https://github.com/Vedant159357).*
