use std::io;

fn main() {
    let limit: u32 = read_line().parse().unwrap();
    let line = read_line();
    let busy = 0;
    for word in line.split_whitespace() {
        let passengers: u32 = word.parse().unwrap();
        println!("{} passengers, limit {}", passengers, limit);
    }
    println!("Busy: {}", busy);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
