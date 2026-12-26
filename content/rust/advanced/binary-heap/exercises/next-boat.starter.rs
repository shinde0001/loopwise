use std::io;

fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        let (boat, late) = line.split_once(',').unwrap();
        println!("{}. {} ({} min late)", number, boat, late);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
