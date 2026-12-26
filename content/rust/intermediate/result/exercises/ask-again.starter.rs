use std::io;

fn main() {
    println!("How many people?");
    let people: u32 = read_line().parse().unwrap();
    println!("Group of {}: {} cents", people, people * 400);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
