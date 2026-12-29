use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (weight, bias) = (numbers[0], numbers[1]);

    // Day 1 is x = 1 with y = 3. Day 4 is x = 4 with y = 9.
    let quiet = weight * 1.0 + bias - 3.0;
    let busy = weight * 4.0 + bias - 9.0;

    // busy smaller than quiet: weight up. busy larger than quiet: weight down.
    // The same (differ by less than 0.001): bias up when the miss is negative,
    // bias down when it is positive, done when it is 0.
    println!("{} {}", quiet, busy);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
