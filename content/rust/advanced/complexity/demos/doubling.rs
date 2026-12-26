fn linear_worst(n: usize) -> usize {
    n
}

fn binary_worst(n: usize) -> usize {
    let mut size = n;
    let mut steps = 0;
    while size > 0 {
        size /= 2;
        steps += 1;
    }
    steps
}

fn main() {
    let mut n = 1000;
    for _ in 0..4 {
        println!("n = {:>5}: linear {:>5}, binary {:>2}", n, linear_worst(n), binary_worst(n));
        n *= 2;
    }
}
