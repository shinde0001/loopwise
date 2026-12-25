use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let age: i32 = line.trim().parse().unwrap();

    if age < 6 {
        println!("Fare: 0 cents");
    } else if age < 16 {
        println!("Fare: 150 cents");
    } else if age >= 65 {
        println!("Fare: 200 cents");
    } else {
        println!("Fare: 400 cents");
    }
}
