use std::io;

struct Neuron {
    weights: Vec<f64>,
    bias: f64,
}

impl Neuron {
    fn output(&self, x: &[f64]) -> f64 {
        let mut z = self.bias;
        for (w, x) in self.weights.iter().zip(x) {
            z += w * x;
        }
        1.0 / (1.0 + (-z).exp())
    }
}

fn layer(neurons: &[Neuron], x: &[f64]) -> Vec<f64> {
    neurons.iter().map(|n| n.output(x)).collect()
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let switches: Vec<f64> = line
        .split_whitespace()
        .map(|n| n.parse().unwrap())
        .collect();
    let hidden = vec![
        Neuron { weights: vec![10.0, 10.0], bias: -5.0 },
        Neuron { weights: vec![10.0, 10.0], bias: -15.0 },
    ];
    let output = vec![Neuron { weights: vec![10.0, -20.0], bias: -5.0 }];
    let middle = layer(&hidden, &switches);
    let light = layer(&output, &middle);
    if light[0] > 0.5 {
        println!("light on");
    } else {
        println!("light off");
    }
}
