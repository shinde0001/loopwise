use std::collections::BTreeSet;
use std::io;

fn main() {
    let tickets: Vec<u32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();

    // A ticket goes to the test part when its number is a multiple of 3.
    let mut train: Vec<u32> = Vec::new();
    let mut test: Vec<u32> = Vec::new();
    for &ticket in &tickets {
        if ticket % 3 == 0 {
            test.push(ticket);
        } else {
            train.push(ticket);
        }
    }

    let train_set: BTreeSet<u32> = train.iter().cloned().collect();
    let test_set: BTreeSet<u32> = test.iter().cloned().collect();
    println!("train {}, test {}", train.len(), test.len());
    println!("shared tickets {}", train_set.intersection(&test_set).count());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
