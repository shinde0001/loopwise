use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let rows: i32 = line.trim().parse().unwrap();
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let seats: i32 = line.trim().parse().unwrap();

    for row in 1..=rows {
        println!("Row {}:", row);
    }
    println!("{} seats", rows * seats);
}
