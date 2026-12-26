// file: main.rs
use std::io;

mod fares {
    pub fn adult() -> u32 {
        base() + 50
    }

    pub fn child() -> u32 {
        base() / 2
    }

    fn base() -> u32 {
        400
    }
}

fn main() {
    let kind = read_line();
    if kind == "adult" {
        println!("{} cents", fares::adult());
    } else if kind == "child" {
        println!("{} cents", fares::child());
    } else {
        println!("No fare for {}", kind);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
// file: fares.rs
