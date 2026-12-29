use std::io::{self, BufRead};

fn main() {
    let mut reader = io::stdin().lock();
    let mut line = String::new();
    let mut number = 0;
    loop {
        line.clear();
        let n = reader.read_line(&mut line).unwrap();
        if n == 0 {
            break;
        }
        number += 1;
    }
    println!("longest: 0 bytes (line {})", number);
}
