use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let numbers: Vec<usize> = line
        .split_whitespace()
        .map(|n| n.parse().unwrap())
        .collect();
    let (days, batch_size, epochs) = (numbers[0], numbers[1], numbers[2]);
    let per_epoch = days.div_ceil(batch_size);
    println!(
        "{} steps in one epoch, {} steps in all",
        per_epoch,
        per_epoch * epochs
    );
}
