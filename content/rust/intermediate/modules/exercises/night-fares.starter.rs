use std::io;

mod fares {
    fn base() -> u32 {
        400
    }

    pub fn adult() -> u32 {
        base() + 50
    }

    pub fn child() -> u32 {
        base() / 2
    }
}

fn main() {
    let time = read_line();
    let kind = read_line();
    println!("{} {}: {} cents", time, kind, fares::adult());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
