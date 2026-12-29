use std::fs;

struct Model {
    weights: [f32; 2],
    bias: f32,
}

fn predict(m: &Model, passengers: f32, rain: f32) -> f32 {
    m.weights[0] * passengers + m.weights[1] * rain + m.bias
}

fn main() {
    let saved = Model { weights: [2.0, -1.0], bias: 6.0 };
    // Written as passengers, rain, bias ...
    let text = format!("{} {} {}\n", saved.weights[0], saved.weights[1], saved.bias);
    fs::write("two.model", text).expect("the file could not be written");

    // ... and read as rain, passengers, bias.
    let read = fs::read_to_string("two.model").expect("the file could not be read");
    let numbers: Vec<f32> = read.split_whitespace().map(|w| w.parse().unwrap()).collect();
    let loaded = Model { weights: [numbers[1], numbers[0]], bias: numbers[2] };
    println!("saved:  {} queue", predict(&saved, 1.5, 1.0));
    println!("loaded: {} queue", predict(&loaded, 1.5, 1.0));
}
