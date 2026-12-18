# Foundations of Artificial Intelligence

**A free, university-level, self-paced course on how artificial intelligence works: from first principles and the mathematics behind them to expert applications, with an interactive lab for every big idea.**

### [Start the course](https://prajindra.github.io/foundations-of-ai-course/)

![Course home: eight lectures in three strands, reasoning, learning, and generating and acting](docs/screenshots/01-home.png)

| | |
|---|---|
| **Format** | Self-paced, interactive web course in a university lecture format. Works in any modern browser, on desktop and mobile |
| **Level** | Introductory undergraduate (first or second year). Also suitable for professionals moving into AI |
| **Time** | About 12 hours of guided study: a diagnostic, 8 lectures, 42 worked problems and a final exam |
| **Prerequisites** | School algebra and basic probability. No programming needed. Calculus helps for Lectures 4 and 6, and each lecture explains what it uses |
| **Credential** | Certificate of completion for a final exam score of 80% or more |
| **Version** | 1.0, December 2026 |
| **Licence** | CC BY 4.0 |

## Who it is for
Students starting a degree or a career in AI, engineers and developers who use AI tools and want to know what is inside them, and managers and policy professionals who need to judge AI systems with confidence. The diagnostic adjusts the path for each of these roles.

## What you will learn
1. Define AI, machine learning, deep learning and generative AI, and specify a problem as a rational agent.
2. Solve problems with search: breadth-first, depth-first, greedy and A*, and minimax with alpha-beta pruning for games.
3. Reason under uncertainty with Bayes' rule, Bayesian networks and naive Bayes.
4. Train a model from data with a loss function and gradient descent, and recognise overfitting.
5. Build and evaluate classifiers with the confusion matrix, precision, recall and ROC curves.
6. Explain how neural networks learn by backpropagation, and how convolutional networks see images.
7. Explain how Transformers and large language models generate text: tokens, embeddings, attention and sampling.
8. Explain reinforcement learning with the Bellman equation and Q-learning, and judge the limits and right use of each technique.

## How every lecture works
Each lecture follows the same five-part structure, so learners always know where they are:

1. **Concepts** in plain language, with infographics and diagrams.
2. **Mathematics**: the equations, properly typeset, each followed by an "In plain words" explanation.
3. **How it works**: interactive labs that run the real algorithm in the browser, with charts that update live.
4. **Applications**, as a ladder from foundational uses to expert and research-level uses.
5. **Practice**: a "Key facts to remember" table, a problem set with worked solutions, and a concept check.

## A tour of the course

**1. A syllabus and a diagnostic.** The syllabus sets out the schedule, prerequisites and assessment. The diagnostic asks your role and two questions per lecture, then marks each lecture *Core* (study in full) or *Quick review*.

![Syllabus](docs/screenshots/02-syllabus.png)

![Diagnostic with role choice](docs/screenshots/03-diagnostic.png)

**2. Lecture 1 maps the field.** Select a ring to see how AI, machine learning, deep learning and generative AI relate, then follow seventy years of AI history and design agents with PEAS.

![Nested rings of AI in Lecture 1](docs/screenshots/04-lecture1-rings.png)

**3. Lecture 2 makes search visible.** Draw walls and watch breadth-first, depth-first, greedy and A* search explore the grid, then compare the nodes each one expands.

![Pathfinding lab comparing search algorithms in Lecture 2](docs/screenshots/05-lecture2-search.png)

**4. Lecture 3 shows belief changing.** Flip a coin and watch a Bayesian prior turn into a posterior, then try explaining away in a Bayesian network.

![Bayesian updating lab in Lecture 3](docs/screenshots/06-lecture3-bayes.png)

**5. The mathematics, explained.** Every equation is typeset and paired with a plain-language reading.

![The mathematics of gradient descent in Lecture 4](docs/screenshots/07-lecture4-maths.png)

**6. Lecture 4 trains a model in front of you.** Step gradient descent across the loss surface and watch the line fit the data and the loss fall.

![Gradient descent lab with loss surface in Lecture 4](docs/screenshots/08-lecture4-gradient-descent.png)

**7. Lecture 6 trains a neural network in the browser.** Choose a dataset, set the hidden neurons and learning rate, and watch the decision boundary form.

![Neural network training lab in Lecture 6](docs/screenshots/09-lecture6-neural-network.png)

**8. Lecture 7 opens up a language model.** Change the temperature and top-k and sample the next word, then explore attention and word embeddings.

![Next-word sampling lab in Lecture 7](docs/screenshots/10-lecture7-sampling.png)

**9. Lecture 8 teaches an agent by reward.** Train a Q-learning agent on a grid world and walk the policy it learns.

![Q-learning grid world in Lecture 8](docs/screenshots/11-lecture8-q-learning.png)

**10. Help when you need it.** A searchable glossary explains 72 terms in plain language and links each to its lecture.

![Searchable glossary](docs/screenshots/12-glossary.png)

**11. Works on any screen.**

<img src="docs/screenshots/13-mobile-home.png" alt="Course home on a phone" width="300">

## Course structure
| Lecture | Title | Time | Interactive labs and diagrams |
|---|---|---|---|
| — | Diagnostic | 5 min | Role selection and 16 questions that set the learning path |
| 1 | What is AI? Agents and rational decisions | 70 min | Nested AI rings, history timeline, agent loop, PEAS explorer, expected-utility tool, sorting activity |
| 2 | Problem solving by search | 80 min | Search tree, combinatorial explosion chart, pathfinding lab (BFS, DFS, greedy, A*), minimax and alpha-beta stepper |
| 3 | Reasoning under uncertainty | 80 min | 1,000-person icon array for Bayes' rule, Beta updating, Bayesian network with explaining away, naive Bayes spam filter |
| 4 | Learning from data | 90 min | Machine-learning workflow, gradient descent with loss surface and loss curve, under- and overfitting, k-means clustering |
| 5 | Classification and evaluation | 85 min | Sigmoid explorer, threshold with confusion matrix and ROC curve, k-nearest neighbours, decision-tree split and entropy |
| 6 | Neural networks and deep learning | 95 min | Network diagram, single neuron, activation functions, neural network trained in the browser, convolution lab |
| 7 | Transformers and generative AI | 90 min | LLM pipeline, scaling chart, next-word sampler, attention demo, query-key arithmetic, embedding map and analogies |
| 8 | Reinforcement learning and the frontier | 90 min | Agent-environment loop, discounting chart, multi-armed bandit, Q-learning grid world, capstone "choose the right technique" |
| — | Final exam | 40 min | 24 questions, results per lecture, certificate at 80% |

Every lecture ends with a "Key facts to remember" table, a problem set with worked solutions, a concept check and further reading.

## Instructional design
- **University format:** lectures with stated objectives, a syllabus, problem sets and a final exam, in the style of an open university course. Original content throughout.
- **Concrete to abstract to applied:** each idea moves from a plain-language concept, to its mathematics, to an interactive lab, to applications from foundational to expert.
- **Adaptive path:** the diagnostic marks each lecture *Core* or *Quick review* and tailors the role callouts to the learner.
- **Practice with feedback:** 42 numeric problems check answers with a tolerance and show worked solutions; concept checks explain every option.
- **Remediation:** the final exam reports results per lecture and links back to lectures that need revisiting.
- **Privacy:** progress is saved only in the learner's browser (localStorage). No data is collected.
- **Accessible:** keyboard-operable labs, visible focus, text alternatives for diagrams, and reduced-motion support.

## Run it yourself
- **Online:** [prajindra.github.io/foundations-of-ai-course](https://prajindra.github.io/foundations-of-ai-course/), hosted free on GitHub Pages.
- **Source:** [github.com/prajindra/foundations-of-ai-course](https://github.com/prajindra/foundations-of-ai-course)
- **Offline:** download this repository and open `index.html` in a browser.
- **Your own copy:** fork the repository, then in **Settings**, open **Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.

No build step and no server. Plain HTML, CSS and JavaScript.

## Built with
- Plain HTML, CSS and JavaScript, so it runs anywhere and is easy to adapt.
- A small shared engine (`assets/js/core.js`) for progress, the adaptive path, quizzes, problem sets and activities, and a small plotting library (`assets/js/viz.js`) for the live charts.
- [KaTeX](https://katex.org) (MIT licence), included in `assets/vendor/katex`, to typeset the mathematics.
- Visual design made with the open-source [Hallmark](https://github.com/nutlope/hallmark) design skill, Werkstatt theme, and checked with its design linter.

## Main sources
Russell and Norvig, *Artificial Intelligence: A Modern Approach*; Turing (1950); Hart, Nilsson and Raphael (1968) on A*; James, Witten, Hastie and Tibshirani, *An Introduction to Statistical Learning*; Goodfellow, Bengio and Courville, *Deep Learning*; Vaswani and colleagues (2017), *Attention Is All You Need*; Kaplan and colleagues (2020) and Hoffmann and colleagues (2022) on scaling; Ouyang and colleagues (2022) on learning from human feedback; Sutton and Barto, *Reinforcement Learning: An Introduction*; Silver and colleagues (2017) and Jumper and colleagues (2021). Full links are in each lecture.

## Author
Designed and developed by Prajindra ([GitHub](https://github.com/prajindra)). [Add a short bio and LinkedIn link here.]

*Content current as of December 2026.*
