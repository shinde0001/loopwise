use std::io::{self, BufRead};

fn main() {
    let mut reader = io::stdin().lock();
    let mut line = String::new();
    let mut number = 0;
    let mut longest = 0;
    let mut longest_at = 0;
    loop {
        line.clear();
        let n = reader.read_line(&mut line).unwrap();
        if n == 0 {
            break;
        }
        number += 1;
        let length = line.trim_end_matches('\n').len();
        if length > longest {
            longest = length;
            longest_at = number;
        }
    }
    println!("longest: {} bytes (line {})", longest, longest_at);
}
