use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let fare: i32 = line.trim().parse().unwrap();

    println!("Tickets: 1");
    println!("Total: {} cents", fare);
}
