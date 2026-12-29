use std::fs;

fn main() {
    let mean = 250.0_f32;
    let spread = 100.0_f32;
    let weight = 1.98765432_f32;
    let bias = 6.01234567_f32;

    let text = format!("queue-model 1\nscaling {} {}\nline {} {}\n", mean, spread, weight, bias);
    fs::write("queue.model", &text).expect("the file could not be written");

    let read = fs::read_to_string("queue.model").expect("the file could not be read");
    for line in read.lines() {
        println!("| {}", line);
    }

    // The file has 8 words: the name, the version, and two labels with two numbers each.
    let words: Vec<&str> = read.split_whitespace().collect();
    if words.len() != 8 {
        println!("the file is not complete");
        return;
    }
    let m: f32 = words[3].parse().unwrap();
    let s: f32 = words[4].parse().unwrap();
    let w: f32 = words[6].parse().unwrap();
    let b: f32 = words[7].parse().unwrap();
    println!("before {:.6}", weight * (310.0 - mean) / spread + bias);
    println!("after  {:.6}", w * (310.0 - m) / s + b);
}
