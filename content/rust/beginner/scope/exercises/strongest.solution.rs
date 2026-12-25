use std::io;

fn main() {
    let a = read_number();
    let b = read_number();
    let c = read_number();
    println!("Readings: {} {} {}", a, b, c);
    println!("Strongest: {}", strongest(a, b, c));
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}

fn strongest(a: u32, b: u32, c: u32) -> u32 {
    let mut best = a;
    if b > best {
        best = b;
    }
    if c > best {
        best = c;
    }
    best
}
