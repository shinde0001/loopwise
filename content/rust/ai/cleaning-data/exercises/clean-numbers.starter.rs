use std::io::{self, BufRead};

fn main() {
    let mut lines = 0;
    for line in io::stdin().lock().lines() {
        let text = line.unwrap();
        println!("ok {}", text.trim());
        lines += 1;
    }
    println!("kept: {}", lines);
}
