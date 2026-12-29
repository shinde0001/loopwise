use std::fs;

fn main() {
    let weight = 1.98765432_f32;
    let bias = 6.01234567_f32;
    fs::write("tiny.model", format!("{} {}\n", weight, bias)).expect("the file could not be written");

    let text = fs::read_to_string("tiny.model").expect("the file could not be read");
    let numbers: Vec<f32> = text.split_whitespace().map(|word| word.parse().unwrap()).collect();
    println!("{} numbers: {} {}", numbers.len(), numbers[0], numbers[1]);
    println!("the same bits: {}", numbers[0] == weight && numbers[1] == bias);
}
