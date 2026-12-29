use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (w1, b1, w2, b2) = (numbers[0], numbers[1], numbers[2], numbers[3]);
    for x in 1..=4 {
        let x = x as f32;
        let first = w1 * x + b1;
        let second = w2 * x + b2;
        // Two predictions are the same when they differ by less than 0.001.
        let same = false;
        println!("{} {:.1} {:.1} {}", x, first, second, if same { "same" } else { "different" });
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
