use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let mut total = 0;
    for id in 1..=machines {
        total += id * 10 + 1 + id * 10 + 2;
    }
    println!("Total: {}", total);
}
