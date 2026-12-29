use std::io;

fn next(seed: &mut u64) -> u64 {
    *seed = (*seed * 1103515245 + 12345) % 2147483648;
    *seed
}

fn sum_of(piece: &[u8]) -> u64 {
    piece.iter().map(|&b| b as u64).sum()
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let count: usize = line.trim().parse().unwrap();

    let mut seed = 7;
    let mut brightness: Vec<u8> = Vec::new();
    for _ in 0..count {
        brightness.push((next(&mut seed) >> 16) as u8);
    }

    println!("sum: {}", sum_of(&brightness));
    println!("pieces: 1");
}
