use std::io;
use std::thread;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let fares: Vec<u32> = line.split_whitespace().map(|word| word.parse().unwrap()).collect();
    let highs: Vec<u32> = thread::scope(|s| {
        let mut handles = Vec::new();
        for part in fares.chunks(3) {
            handles.push(s.spawn(move || *part.iter().max().unwrap()));
        }
        handles.into_iter().map(|handle| handle.join().unwrap()).collect()
    });
    for (index, high) in highs.iter().enumerate() {
        println!("Part {}: highest {}", index + 1, high);
    }
    match highs.iter().max() {
        Some(best) => println!("Highest: {}", best),
        None => println!("Highest: none"),
    }
}
