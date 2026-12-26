use std::thread;

fn main() {
    let fares = vec![40, 55, 30, 70, 25, 60, 15, 80];
    let (left, right) = fares.split_at(4);
    let (a, b) = thread::scope(|s| {
        let first = s.spawn(|| left.iter().sum::<u32>());
        let second = s.spawn(|| right.iter().sum::<u32>());
        (first.join().unwrap(), second.join().unwrap())
    });
    println!("{} + {} = {}", a, b, a + b);
    println!("Fares in main: {}", fares.len());
}
