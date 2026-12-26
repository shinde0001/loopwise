use std::io;

// A voyage goes through four states, in this order only:
// boarding, closed, sailing, arrived.
fn main() {
    let count: usize = read_line().parse().unwrap();
    for _ in 0..count {
        let order = read_line();
        println!("Refused: unknown order {}", order);
    }
    println!("Final: boarding");
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
