use std::io;

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().to_string()
}

fn mistakes(x: &[u32], y: &[u8], cut: u32) -> usize {
    let mut wrong = 0;
    for i in 0..x.len() {
        let predicted = if x[i] >= cut { 1 } else { 0 };
        if predicted != y[i] {
            wrong += 1;
        }
    }
    wrong
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut x: Vec<u32> = Vec::new();
    let mut y: Vec<u8> = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let mut parts = line.split_whitespace();
        x.push(parts.next().unwrap().parse().unwrap());
        y.push(parts.next().unwrap().parse().unwrap());
    }

    let mut best = 1;
    for cut in 2..=30 {
        if mistakes(&x, &y, cut) < mistakes(&x, &y, best) {
            best = cut;
        }
    }
    println!("cut: {}", best);
    println!("mistakes: {}", mistakes(&x, &y, best));
}
