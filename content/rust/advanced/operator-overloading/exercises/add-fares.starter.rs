use std::io;
use std::ops::Add;

#[derive(Debug, Clone, Copy)]
struct Cents(u32);

impl Add for Cents {
    type Output = Cents;

    fn add(self, other: Cents) -> Cents {
        let _ = other;
        self
    }
}

fn main() {
    let mut total = Cents(0);
    for line in read_lines() {
        let fare = Cents(line.parse().unwrap());
        total = total + fare;
    }
    println!("total: {} cents", total.0);
}

fn read_lines() -> Vec<String> {
    let mut first = String::new();
    io::stdin().read_line(&mut first).unwrap();
    let n: usize = first.trim().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..n {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        lines.push(String::from(line.trim()));
    }
    lines
}
