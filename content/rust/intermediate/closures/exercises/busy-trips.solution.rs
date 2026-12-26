use std::io;

fn main() {
    let limit: u32 = read_line().parse().unwrap();
    let line = read_line();
    let is_busy = |passengers: u32| passengers > limit;
    let mut busy = 0;
    for word in line.split_whitespace() {
        let passengers: u32 = word.parse().unwrap();
        if is_busy(passengers) {
            busy += 1;
        }
    }
    println!("Busy: {}", busy);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
