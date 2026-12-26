use std::time::Instant;

fn work() -> u64 {
    let mut total = 0;
    for i in 0..200_000u64 {
        total += i % 7;
    }
    total
}

fn main() {
    let mut times = Vec::new();
    let mut answer = 0;
    for _ in 0..5 {
        let start = Instant::now();
        answer = work();
        times.push(start.elapsed());
    }
    times.sort();
    println!("answer {}", answer);
    println!("5 runs, fastest is not slower than slowest: {}", times[0] <= times[4]);
    println!("the numbers themselves change at every run");
}
