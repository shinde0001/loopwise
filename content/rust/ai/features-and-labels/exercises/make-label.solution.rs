use std::io::{self, BufRead};

fn main() {
    for line in io::stdin().lock().lines() {
        let boarded: u32 = line.unwrap().trim().parse().unwrap();
        let y = u8::from(boarded >= 100);
        println!("{}", y);
    }
}
