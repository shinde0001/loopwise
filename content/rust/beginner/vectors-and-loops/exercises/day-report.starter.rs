use std::io;

fn main() {
    let count = read_number();
    let mut fares = Vec::new();
    for _ in 0..count {
        fares.push(read_number());
    }
    println!("{:?}", fares);
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}
