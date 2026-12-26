use std::io;

fn main() {
    let limit = read_number();
    let trips = read_numbers();
    let mut busy = 0;
    for p in &trips {
        if *p > limit {
            busy += 1;
        }
    }
    println!("{} busy: {:?}", busy, trips);
}

fn read_numbers() -> Vec<u32> {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.split_whitespace().map(|w| w.parse().unwrap()).collect()
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}
