use std::io;
use std::ops::{AddAssign, Mul};

#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Cents(u32);

impl Mul<u32> for Cents {
    type Output = Cents;

    fn mul(self, times: u32) -> Cents {
        let _ = times;
        self
    }
}

impl AddAssign for Cents {
    fn add_assign(&mut self, other: Cents) {
        let _ = other;
    }
}

fn price(kind: &str) -> Option<Cents> {
    match kind {
        "adult" => Some(Cents(450)),
        "child" => Some(Cents(200)),
        "bike" => Some(Cents(150)),
        _ => None,
    }
}

fn main() {
    let mut total = Cents(0);
    let mut biggest = Cents(0);
    let mut biggest_kind = String::from("none");
    for line in read_lines() {
        let parts: Vec<&str> = line.split(',').collect();
        let count: u32 = parts[1].parse().unwrap();
        if let Some(each) = price(parts[0]) {
            let sum = each * count;
            total += sum;
            if sum > biggest {
                biggest = sum;
                biggest_kind = String::from(parts[0]);
            }
        }
    }
    println!("total: {} cents", total.0);
    println!("biggest line: {}", biggest_kind);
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
