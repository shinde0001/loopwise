use std::io;

fn main() {
    // One line: the number of sailings, the percent for training, the percent for validation.
    let line = read_line();
    let numbers: Vec<usize> = line.split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (n, train_percent, validation_percent) = (numbers[0], numbers[1], numbers[2]);

    // Each part is n * percent / 100, rounded down. The test part gets what is left.
    let train = n * train_percent / 100;
    let validation = n * validation_percent / 100;
    let test = n * 20 / 100;
    println!("train {}, validation {}, test {}", train, validation, test);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
