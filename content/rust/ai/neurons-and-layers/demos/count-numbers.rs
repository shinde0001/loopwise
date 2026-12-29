struct Layer {
    weights: Vec<Vec<f64>>,
    biases: Vec<f64>,
}

impl Layer {
    fn zeros(inputs: usize, neurons: usize) -> Layer {
        Layer {
            weights: vec![vec![0.0; inputs]; neurons],
            biases: vec![0.0; neurons],
        }
    }

    fn count(&self) -> usize {
        let weights: usize = self.weights.iter().map(|row| row.len()).sum();
        weights + self.biases.len()
    }
}

fn main() {
    let hidden = Layer::zeros(25, 2);
    let output = Layer::zeros(2, 3);
    println!("hidden layer: {} numbers", hidden.count());
    println!("output layer: {} numbers", output.count());
    println!("together:     {} numbers", hidden.count() + output.count());
}
