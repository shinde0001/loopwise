use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f64>().unwrap());
    let n = numbers.next().unwrap() as usize;
    let mut sailings = Vec::new();
    for _ in 0..n {
        let booked = numbers.next().unwrap();
        let label = numbers.next().unwrap() == 1.0;
        sailings.push((booked, label));
    }
    let mut lowest = f64::MAX;
    for &(booked, label) in &sailings {
        if label && booked < lowest {
            lowest = booked;
        }
    }
    let alarms = sailings.iter().filter(|(booked, _)| *booked >= lowest).count();
    let full = sailings.iter().filter(|(_, label)| *label).count();
    println!("Alarm from {:.1}", lowest);
    println!("Precision: {} of {}", full, alarms);
}
