fn greedy(mut amount: usize, bundles: &[usize]) -> u32 {
    let mut count = 0;
    for &bundle in bundles.iter().rev() {
        count += (amount / bundle) as u32;
        amount %= bundle;
    }
    count
}

fn main() {
    let bundles = [1, 5, 12];
    println!("15 passengers, biggest bundle first: {} bundles", greedy(15, &bundles));
    println!("15 passengers, three bundles of 5: {} bundles", 15 / 5);
}
