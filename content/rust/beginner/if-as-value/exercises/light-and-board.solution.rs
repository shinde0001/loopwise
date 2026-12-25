use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: i32 = line.trim().parse().unwrap();
    let mut answer = String::new();
    io::stdin().read_line(&mut answer).unwrap();
    let fog = answer.trim() == "yes";

    let light = if wind >= 50 || fog {
        "red"
    } else if wind >= 30 {
        "yellow"
    } else {
        "green"
    };
    let board = if light == "red" {
        "Stay in port"
    } else if light == "yellow" {
        "Sail with care"
    } else {
        "Normal crossing"
    };
    println!("Wind {}, fog {}", wind, fog);
    println!("Light: {}", light);
    println!("Board: {}", board);
}
