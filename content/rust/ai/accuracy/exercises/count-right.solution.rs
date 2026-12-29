use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<usize>().unwrap());
    let n = numbers.next().unwrap();
    let mut right = 0;
    for _ in 0..n {
        let y = numbers.next().unwrap();
        let p = numbers.next().unwrap();
        if y == p {
            right += 1;
        }
    }
    println!("Accuracy: {:.1}% ({} of {})", 100.0 * right as f64 / n as f64, right, n);
}
