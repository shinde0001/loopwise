use std::collections::HashMap;
use std::io;

fn main() {
    let count = read_number();
    let money: HashMap<String, u32> = HashMap::new();
    for _ in 0..count {
        let line = read_line();
        println!("Line: {}", line);
    }
    println!("{} ports", money.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn read_number() -> u32 {
    read_line().parse().unwrap()
}
