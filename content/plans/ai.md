# AI & Real Work — the 4th level of every language

Each language gets a 4th page after Beginner, Intermediate and Advanced: **AI & Real Work**. Python also gets a 5th: **Deep Learning & Modern AI**. If another language grows too big while writing, it gets a 5th level too: full understanding comes first.
It holds the AI path for that language and the true extras. The basics every programmer needs
(for example using libraries) stay in the three main levels.

Rules:
- The ideas behind AI (data, training, testing) are written once, simply, and shared. Only the code changes per language, so a learner who takes two languages does not read everything twice.
- Training and testing are taught in full detail: before training, training, testing, after training.
- Big models (ChatGPT-size) cannot run on this machine: they are explained, and small models are used.
- Libraries on this machine: Python NumPy, pandas, scikit-learn, OpenCV, PyTorch, onnxruntime; C++ OpenCV 4.5 and Eigen. Rust and C build what they need from scratch; Bash uses command-line tools.

## Shared ideas (written once, used by every language)

### What AI is
- Data in, patterns, predictions out
- Where AI is used today
- AI compared with a normal program
- Kinds of learning: supervised, unsupervised, reinforcement

### Before training (pre)
- Collecting data
- Cleaning: missing, wrong and duplicate values
- Features and labels
- Turning categories and text into numbers
- Scaling
- Train, validation and test sets
- Data leakage, the hidden mistake

### Training
- What a model is
- Fitting a line by hand
- Loss: how wrong the model is
- Gradient descent, step by step
- Learning rate
- Epochs and batches

### Testing
- Accuracy
- Precision and recall
- The confusion matrix
- MAE and RMSE for numbers
- Overfitting and underfitting
- Cross-validation

### After training (post)
- Tuning settings (hyperparameters)
- Saving and loading a model
- Predicting on new data
- Putting a model into an app
- Watching for drift
- Fairness and honest limits

### How ChatGPT-like models work
- Tokens
- Embeddings
- Attention
- Transformers

## Python — two levels, because full understanding needs the room

Python has 5 levels: Beginner, Intermediate, Advanced, **AI & Real Work** (level 4) and
**Deep Learning & Modern AI** (level 5). Every topic gets its own lesson; nothing is squeezed.

### Level 4: AI & Real Work — machine learning, slowly and fully (about 35 lessons)

#### 1. What AI is
- Data in, patterns, predictions out
- Where AI is used today
- AI compared with a normal program
- Kinds of learning: supervised, unsupervised, reinforcement

#### 2. Setup
- pip and virtual environments
- Installing NumPy, pandas and scikit-learn, step by step
- Checking versions, and fixing common install errors

#### 3. Working with data
- NumPy arrays
- pandas tables
- Reading CSV files
- Looking at data: summaries, counts, charts

#### 4. Before training (pre)
- Collecting data
- Cleaning: missing, wrong and duplicate values
- Features and labels
- Turning categories and text into numbers
- Scaling
- Train, validation and test sets
- Data leakage, the hidden mistake

#### 5. Training
- What a model is
- Fitting a line by hand
- Loss: how wrong the model is
- Gradient descent, step by step
- Learning rate
- Epochs and batches

#### 6. First models (scikit-learn)
- Linear regression
- Logistic regression
- Decision trees
- k-nearest neighbours
- Grouping without labels: k-means

#### 7. Testing
- Accuracy
- Precision and recall
- The confusion matrix
- MAE and RMSE for numbers
- Overfitting and underfitting
- Cross-validation

#### 8. After training (post)
- Tuning settings (hyperparameters)
- Saving and loading a model
- Predicting on new data
- Putting a model into a small app
- Watching for drift
- Fairness and honest limits

Projects: a house price predictor · a spam sorter · a customer churn checker

### Level 5: Deep Learning & Modern AI (about 35 lessons)

#### 1. Neural networks from scratch
- One neuron
- Layers
- Activation functions
- How a network learns: backpropagation in plain words

#### 2. PyTorch
- Tensors
- Building a network
- The training loop
- Testing and improving

#### 3. Images as numbers (OpenCV)
- Pixels, colours and sizes
- Blur, sharpen and edges
- Shapes and contours
- Finding and counting things in photos

#### 4. Networks that see
- Convolutions in plain words
- Recognising handwritten digits: the full train, test, improve cycle
- Reading the mistakes

#### 5. Ready-made models
- Trained models and ONNX
- Using a model someone else trained

#### 6. How ChatGPT-like models work
- Tokens
- Embeddings
- Attention
- Transformers

#### 7. Smart search with embeddings
- Finding by meaning, not exact words
- A small search engine

#### 8. Using AI through an API
- Prompts
- Costs and limits
- Handling errors (as text: no internet in the sandbox)

#### 9. AI in production
- Versions of models
- Testing models
- Monitoring

#### 10. Responsible AI
- Fairness
- Privacy
- Safety
- When not to use AI

Projects: a photo sorter · a digit reader · a smart document search

## C++ — AI & Real Work (about 25 lessons)
- Why companies use C++ for AI: speed, cameras, cars, robots
- Linear algebra with Eigen: vectors, matrices, a model as maths
- The shared ideas, with a small model written in C++
- Computer vision with OpenCV: images, filters, edges, contours, counting objects
- Running trained models fast with ONNX
- Measuring speed and memory; making models smaller
- Projects: a defect finder for a factory camera · a coin counter · a fast image classifier

## C — AI & Real Work (about 20 lessons)
- Building logic from bits: gates and an adder (how a CPU does maths)
- Numbers for AI: floats, arrays of weights, matrix multiply by hand
- A neuron and a small neural network from scratch in C
- Training it: loss and gradient descent in plain C
- AI on small devices: memory limits, fixed-point numbers
- How tools like llama.cpp run big models on a laptop (explained)
- Projects: a tiny digit reader · a sensor anomaly detector

## Rust — AI & Real Work (about 20 lessons)
- Why Rust for AI tools: fast and safe
- Data processing: reading, cleaning and summarising large files
- The shared ideas, with a small model written in Rust
- A neural network from scratch in Rust
- How Rust AI libraries are used (candle, ort, linfa — explained; crates cannot be installed here)
- Projects: a fast data cleaner · a small prediction service

## Bash — AI & Real Work (about 15 lessons)
- AI tools from the terminal: what they are and how they are run
- Data pipelines: preparing data with cut, sort, awk and friends
- Running training jobs and saving logs
- Calling AI APIs with curl (as text: no internet in the sandbox)
- Automating AI jobs: schedules, retries, checking results
- Projects: a nightly data-prep job · a model run report
