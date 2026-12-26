use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let numbers: Vec<usize> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let size = numbers[0];
    let wanted = numbers[1];
    let bookings: Vec<usize> = (1..=size).collect();
    let mut steps = 0;
    let mut found = false;
    for booking in &bookings {
        steps += 1;
        if *booking == wanted {
            found = true;
            break;
        }
    }
    if found {
        println!("Found {} after {} steps", wanted, steps);
    } else {
        println!("{} not found after {} steps", wanted, steps);
    }
}
