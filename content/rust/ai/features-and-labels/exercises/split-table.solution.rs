use std::io::{self, BufRead};

fn to_example(line: &str) -> (Vec<f64>, u8) {
    let parts: Vec<&str> = line.trim().split(',').collect();
    let booked: f64 = parts[2].parse().unwrap();
    let windy = if parts[3] == "yes" { 1.0 } else { 0.0 };
    let weekend = if parts[1] == "Sat" || parts[1] == "Sun" { 1.0 } else { 0.0 };
    let boarded: u32 = parts[4].parse().unwrap();
    (vec![booked / 100.0, windy, weekend], u8::from(boarded >= 100))
}

fn main() {
    let mut x: Vec<Vec<f64>> = Vec::new();
    let mut y: Vec<u8> = Vec::new();
    for line in io::stdin().lock().lines() {
        let (features, label) = to_example(&line.unwrap());
        println!("x = {:?} y = {}", features, label);
        x.push(features);
        y.push(label);
    }
    let width = if x.is_empty() { 0 } else { x[0].len() };
    println!("features per example: {}", width);
    let full = y.iter().filter(|&&label| label == 1).count();
    println!("full: {} of {}", full, y.len());
}
