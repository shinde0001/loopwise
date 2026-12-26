use std::thread;

fn main() {
    let fares = vec![40, 55, 30, 70, 25, 60];
    let low = fares[..3].to_vec();
    let high = fares[3..].to_vec();
    let a = thread::spawn(move || low.iter().sum::<u32>());
    let b = thread::spawn(move || high.iter().sum::<u32>());
    let sum_a = a.join().unwrap();
    let sum_b = b.join().unwrap();
    println!("first half: {}", sum_a);
    println!("second half: {}", sum_b);
    println!("all {} fares: {}", fares.len(), sum_a + sum_b);
}
