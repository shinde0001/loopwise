use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let day: i32 = line.trim().parse().unwrap();

    match day {
        1..=5 => println!("Day {}: weekday, 8 crossings", day),
        6 | 7 => println!("Day {}: weekend, 5 crossings", day),
        _ => println!("Day {}: no such day", day),
    }
}
