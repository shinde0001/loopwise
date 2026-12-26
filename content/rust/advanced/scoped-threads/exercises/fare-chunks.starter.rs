use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let mut highest = 0;
    for (index, part) in fares.chunks(3).enumerate() {
        let high = *part.iter().max().unwrap();
        println!("Part {}: highest {}", index + 1, high);
        if high > highest {
            highest = high;
        }
    }
    if fares.is_empty() {
        println!("Highest: none");
    } else {
        println!("Highest: {}", highest);
    }
}
