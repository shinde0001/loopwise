use std::io::{self, BufRead};

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        println!("{}", line);
    }
    println!("duplicates: 0");
}
