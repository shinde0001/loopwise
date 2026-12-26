fn compare_all_pairs(n: usize) -> usize {
    let mut comparisons = 0;
    for first in 0..n {
        for second in (first + 1)..n {
            comparisons += 1;
            let _ = (first, second);
        }
    }
    comparisons
}

fn main() {
    for n in [10, 20, 40, 80] {
        println!("{} bookings: {} comparisons", n, compare_all_pairs(n));
    }
}
