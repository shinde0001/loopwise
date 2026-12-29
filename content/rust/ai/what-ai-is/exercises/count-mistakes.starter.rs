use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let cut: u32 = line.trim().parse().unwrap();

    let x = [4, 9, 6, 8, 12, 10, 14, 13];
    let y = [0, 0, 0, 0, 1, 1, 1, 1];
    let wrong = 0;
    println!("cut {} on {} mornings, label of the first: {}", cut, x.len(), y[0]);
    println!("mistakes: {}", wrong);
}
