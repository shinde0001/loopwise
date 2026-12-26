use std::io;

fn fare(age: u32) -> u32 {
    if age < 4 {
        0
    } else if age <= 16 {
        250
    } else {
        450
    }
}

fn check_fares() {
    assert_eq!(fare(3), 0);
    assert_eq!(fare(4), 250);
    assert_eq!(fare(16), 250);
    assert_eq!(fare(17), 450);
}

fn main() {
    check_fares();
    let age: u32 = read_line().parse().unwrap();
    println!("Age {}: {} cents", age, fare(age));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
