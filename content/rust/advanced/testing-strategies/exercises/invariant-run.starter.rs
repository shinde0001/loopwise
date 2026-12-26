use std::io;

// The first line is a seed, the second the number of steps. Every step:
//   seed = (seed * 1103515245 + 12345) % 2147483648   (use u64)
//   pick = (seed >> 16) % 6
// pick 0 empties the deck. Otherwise pick cars drive on, if there is room
// (ten at most), and are refused if not. After every step check the deck.
fn main() {
    let seed: u64 = read_line().parse().unwrap();
    let steps: u32 = read_line().parse().unwrap();
    println!("Steps: {}, seed {}", steps, seed);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
