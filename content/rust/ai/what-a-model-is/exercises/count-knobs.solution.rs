use std::io;

fn parameters(inputs: usize, neurons: usize) -> usize {
    // Every neuron has one weight for each input, and one bias.
    neurons * (inputs + 1)
}

fn main() {
    let numbers: Vec<usize> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (inputs, hidden_neurons, outputs) = (numbers[0], numbers[1], numbers[2]);
    let hidden = parameters(inputs, hidden_neurons);
    let output = parameters(hidden_neurons, outputs);
    let all = hidden + output;
    println!("hidden {}", hidden);
    println!("output {}", output);
    println!("all {}", all);
    println!("bytes {}", all * 4);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
