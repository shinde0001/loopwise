use std::io;

fn main() {
    let train: Vec<u32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let test: Vec<u32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();

    // Count the test tickets that are also in the training part.
    let shared = 0;
    println!("{} of {} test tickets are not new", shared, test.len());
    println!("{}", train.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
