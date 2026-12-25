use std::io;

fn main() {
    let count = read_number();
    let mut fares = Vec::new();
    for _ in 0..count {
        fares.push(read_number());
    }
    let mut total = 0;
    let mut biggest = 0;
    let mut children = 0;
    for fare in &fares {
        total += *fare;
        if *fare > biggest {
            biggest = *fare;
        }
        if *fare == 250 {
            children += 1;
        }
    }
    println!("Total: {}", total);
    println!("Biggest: {}", biggest);
    println!("Children: {}", children);
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}
