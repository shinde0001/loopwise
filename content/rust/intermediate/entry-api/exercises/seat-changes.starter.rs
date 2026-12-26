use std::collections::HashMap;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut bookings: HashMap<String, String> = HashMap::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() != 2 {
            println!("Bad line: {}", line);
            continue;
        }
        bookings.insert(String::from(parts[0]), String::from(parts[1]));
    }
    println!("{} bookings", bookings.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
