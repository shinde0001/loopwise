struct Neuron {
    weights: Vec<f64>,
    bias: f64,
}

impl Neuron {
    fn new(weights: &[f64], bias: f64) -> Neuron {
        Neuron { weights: weights.to_vec(), bias }
    }

    fn z(&self, x: &[f64]) -> f64 {
        let mut z = self.bias;
        for (w, x) in self.weights.iter().zip(x) {
            z += w * x;
        }
        z
    }

    fn output(&self, x: &[f64]) -> f64 {
        1.0 / (1.0 + (-self.z(x)).exp())
    }
}

struct Layer {
    neurons: Vec<Neuron>,
}

impl Layer {
    fn forward(&self, x: &[f64]) -> Vec<f64> {
        self.neurons.iter().map(|n| n.output(x)).collect()
    }
}

fn main() {
    let boat = Neuron::new(&[1.0, 2.0], -3.5);
    for day in [[2.0, 0.0], [2.0, 1.0], [4.0, 0.0], [3.0, 1.0]] {
        let p = boat.output(&day);
        let answer = if p > 0.5 { "second boat" } else { "wait" };
        println!("{} hundred, holiday {}: z = {:4.1}, p = {:.2}, {}", day[0], day[1], boat.z(&day), p, answer);
    }

    let hidden = Layer {
        neurons: vec![Neuron::new(&[10.0, 10.0], -5.0), Neuron::new(&[10.0, 10.0], -15.0)],
    };
    let output = Layer {
        neurons: vec![Neuron::new(&[10.0, -20.0], -5.0)],
    };
    println!("a b  any both  light");
    for switches in [[0.0, 0.0], [0.0, 1.0], [1.0, 0.0], [1.0, 1.0]] {
        let middle = hidden.forward(&switches);
        let light = output.forward(&middle);
        println!("{} {}  {:.2} {:.2}  {:.2}", switches[0], switches[1], middle[0], middle[1], light[0]);
    }
}
