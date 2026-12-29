fn parameters(inputs: usize, neurons: usize) -> usize {
    neurons * (inputs + 1)
}

fn main() {
    let hidden = parameters(25, 6);
    let output = parameters(6, 3);
    println!("the line:      {}", parameters(1, 1));
    println!("one neuron:    {}", parameters(25, 1));
    println!("whole network: {} + {} = {}", hidden, output, hidden + output);
}
