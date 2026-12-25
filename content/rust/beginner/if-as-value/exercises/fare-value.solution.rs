use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let age: i32 = line.trim().parse().unwrap();

    let fare = if age < 6 {
        0
    } else if age < 16 {
        150
    } else {
        400
    };
    println!("Fare: {} cents", fare);
    println!("Return ticket: {} cents", fare * 2);
}
