use std::io;

fn main() {
    let mut fares = vec![450, 250, 900];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let rise: u32 = line.trim().parse().unwrap();

    for fare in &mut fares {
        *fare += rise;
    }
    println!("{:?}", fares);
    println!("Total: {}", total(&fares));
}

fn total(fares: &Vec<u32>) -> u32 {
    let mut sum = 0;
    for fare in fares {
        sum += *fare;
    }
    sum
}
