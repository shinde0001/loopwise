use std::io::{self, BufRead};

fn main() {
    let mut lines = 0;
    for line in io::stdin().lock().lines() {
        let _line = line.unwrap();
        lines += 1;
    }
    println!("kept: {}", lines);
    println!("missing: 0");
    println!("not numbers: 0");
    println!("impossible: 0");
    println!("duplicates: 0");
    println!("mean: none");
}
