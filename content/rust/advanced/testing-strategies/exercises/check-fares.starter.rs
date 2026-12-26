use std::io;

fn fare(age: u32, bags: u32) -> u32 {
    let base = if age < 12 {
        150
    } else if age >= 65 {
        200
    } else {
        300
    };
    base + 50 * bags.saturating_sub(1)
}

// Each line holds an age, a number of bags and the fare that the office expects: 30,2,350
// Run every case through fare, and print ok N or FAIL N: wanted X, got Y.
fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        println!("case {}: {}", number, line);
        println!("{}", fare(30, 0));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
