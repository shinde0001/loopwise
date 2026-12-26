fn count_steps(n: usize) -> usize {
    let mut steps = 0;
    for _ in 0..n {
        steps += 1;
    }
    steps
}

fn main() {
    for n in [10, 100, 1000] {
        println!("n = {}: {} steps", n, count_steps(n));
    }
}
