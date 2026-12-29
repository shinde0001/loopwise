fn sigmoid(z: f64) -> f64 {
    1.0 / (1.0 + (-z).exp())
}

fn main() {
    // One pixel with ink, one hidden neuron, two outputs.
    let x = 1.0;
    let hidden_weight = 0.0;
    let output_weights = [2.0, -1.0];
    let output_biases = [-1.0, 0.5];
    let y = [1.0, 0.0];
    let rate = 1.0;

    let hidden = sigmoid(hidden_weight * x);
    let p = [
        sigmoid(output_weights[0] * hidden + output_biases[0]),
        sigmoid(output_weights[1] * hidden + output_biases[1]),
    ];
    let loss = ((p[0] - y[0]).powi(2) + (p[1] - y[1]).powi(2)) / 2.0;
    println!("hidden {}, p {} {}, loss {}", hidden, p[0], p[1], loss);

    let mut output_blame = [0.0; 2];
    for i in 0..2 {
        output_blame[i] = 2.0 * (p[i] - y[i]) / 2.0 * p[i] * (1.0 - p[i]);
    }
    println!("blame of the outputs {} {}", output_blame[0], output_blame[1]);

    let from_outputs = output_blame[0] * output_weights[0] + output_blame[1] * output_weights[1];
    let hidden_blame = from_outputs * hidden * (1.0 - hidden);
    println!("blame of the hidden neuron {}", hidden_blame);

    let slope = hidden_blame * x;
    println!("slope of the hidden weight {}", slope);
    println!("new hidden weight {}", hidden_weight - rate * slope);
}
