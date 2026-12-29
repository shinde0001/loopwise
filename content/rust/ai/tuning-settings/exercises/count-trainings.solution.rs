use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u64> = text.split_whitespace().map(|w| w.parse().unwrap()).collect();
    let rates = numbers[0];
    let epochs = numbers[1];
    let sizes = numbers[2];
    let seconds = numbers[3];

    let trainings = rates * epochs * sizes;
    println!("{} trainings, {} seconds", trainings, trainings * seconds);
}
