use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let numbers: Vec<usize> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let size = numbers[0];
    let wanted = numbers[1];
    let bookings: Vec<usize> = (1..=size).collect();
    let mut low = 0;
    let mut high = bookings.len();
    let mut steps = 0;
    let mut found = false;
    while low < high {
        let middle = (low + high) / 2;
        steps += 1;
        if bookings[middle] == wanted {
            found = true;
            break;
        } else if bookings[middle] < wanted {
            low = middle + 1;
        } else {
            high = middle;
        }
    }
    if found {
        println!("Found {} after {} steps", wanted, steps);
    } else {
        println!("{} not found after {} steps", wanted, steps);
    }
}
