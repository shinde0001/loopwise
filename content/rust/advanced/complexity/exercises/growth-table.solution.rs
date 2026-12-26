use std::io;

fn binary_worst(n: u64) -> u32 {
    let mut size = n;
    let mut steps = 0;
    while size > 0 {
        size /= 2;
        steps += 1;
    }
    steps
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let mut n: u64 = line.trim().parse().unwrap();
    for _ in 0..3 {
        println!("n={}: linear {}, binary {}, pairs {}", n, n, binary_worst(n), n * (n - 1) / 2);
        n *= 2;
    }
}
