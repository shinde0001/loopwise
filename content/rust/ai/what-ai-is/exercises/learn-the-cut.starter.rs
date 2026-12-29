use std::io;

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().to_string()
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
    println!("cut: 1");
    println!("mistakes: {}", y.len());
}
