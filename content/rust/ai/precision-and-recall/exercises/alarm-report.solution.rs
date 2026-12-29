use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f64>().unwrap());
    let n = numbers.next().unwrap() as usize;
    let threshold = numbers.next().unwrap();
    let mut alarms = 0;
    let mut full = 0;
    let mut both = 0;
    for _ in 0..n {
        let booked = numbers.next().unwrap();
        let label = numbers.next().unwrap() == 1.0;
        let alarm = booked > threshold;
        if alarm {
            alarms += 1;
        }
        if label {
            full += 1;
        }
        if alarm && label {
            both += 1;
        }
    }
    if alarms == 0 {
        println!("Precision: no alarms");
    } else {
        println!("Precision: {:.2}", both as f64 / alarms as f64);
    }
    if full == 0 {
        println!("Recall: no full sailings");
    } else {
        println!("Recall: {:.2}", both as f64 / full as f64);
    }
}
