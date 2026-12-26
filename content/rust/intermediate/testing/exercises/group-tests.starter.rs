use std::io;

fn group_fare(people: u32) -> u32 {
    people * 450
}

fn main() {
    let people: u32 = read_line().parse().unwrap();
    println!("{} people: {} cents", people, group_fare(people));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
