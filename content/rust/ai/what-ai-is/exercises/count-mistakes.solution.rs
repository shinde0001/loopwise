use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let cut: u32 = line.trim().parse().unwrap();

    let x = [4, 9, 6, 8, 12, 10, 14, 13];
    let y = [0, 0, 0, 0, 1, 1, 1, 1];
    let mut wrong = 0;
    for i in 0..x.len() {
        let predicted = if x[i] >= cut { 1 } else { 0 };
        if predicted != y[i] {
            wrong += 1;
        }
    }
    println!("mistakes: {}", wrong);
}
