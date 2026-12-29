use std::io::{self, BufRead};

fn main() {
    for line in io::stdin().lock().lines() {
        let boarded: u32 = line.unwrap().trim().parse().unwrap();
        println!("{}", boarded);
    }
}
