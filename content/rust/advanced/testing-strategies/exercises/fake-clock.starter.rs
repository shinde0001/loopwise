use std::io;

// In production the time comes from the system clock. A test cannot wait for it.
// Make minutes_late work with any clock (a trait Clock with now), and use
// a FakeClock whose minute comes from the input line: scheduled,now
fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        println!("Boat {}: {}", number, line);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
