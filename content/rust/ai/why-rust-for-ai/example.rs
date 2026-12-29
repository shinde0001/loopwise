use std::mem::size_of;
use std::thread;

fn next(seed: &mut u64) -> u64 {
    *seed = (*seed * 1103515245 + 12345) % 2147483648;
    *seed
}

fn sum_of(piece: &[u8]) -> u64 {
    piece.iter().map(|&b| b as u64).sum()
}

fn main() {
    let answers_per_second = 40;
    let budget_ms = 1000.0 / answers_per_second as f64;

    let mut seed = 7;
    let mut brightness: Vec<u8> = Vec::new();
    for _ in 0..100_000 {
        brightness.push((next(&mut seed) >> 16) as u8);
    }
    let bright = brightness.iter().filter(|&&b| b > 200).count();

    let one_thread = sum_of(&brightness);
    let mut parts = [0u64; 4];
    let chunk = brightness.len() / 4;
    thread::scope(|s| {
        for (part, piece) in parts.iter_mut().zip(brightness.chunks(chunk)) {
            s.spawn(move || *part = sum_of(piece));
        }
    });
    let four_threads: u64 = parts.iter().sum();

    println!("time for one answer: {:.1} ms", budget_ms);
    println!("readings: {}", brightness.len());
    println!("bright readings: {}", bright);
    println!("sum with one thread: {}", one_thread);
    println!("sum with four threads: {}", four_threads);
    println!("bytes as u8: {}", brightness.len() * size_of::<u8>());
    println!("bytes as f32: {}", brightness.len() * size_of::<f32>());
    println!("bytes as f64: {}", brightness.len() * size_of::<f64>());
}
