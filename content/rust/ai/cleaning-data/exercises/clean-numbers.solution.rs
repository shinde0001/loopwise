use std::io::{self, BufRead};

fn main() {
    let mut kept = 0;
    for line in io::stdin().lock().lines() {
        let text = line.unwrap();
        let text = text.trim();
        if text.is_empty() {
            println!("missing");
            continue;
        }
        match text.parse::<i64>() {
            Err(_) => println!("not a number"),
            Ok(n) if !(0..=400).contains(&n) => println!("impossible"),
            Ok(n) => {
                println!("ok {}", n);
                kept += 1;
            }
        }
    }
    println!("kept: {}", kept);
}
