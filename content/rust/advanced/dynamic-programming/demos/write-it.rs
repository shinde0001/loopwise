fn main() {
    let bundles = [2, 3];
    let target = 10;
    let mut ways: Vec<u64> = vec![0; target + 1];
    ways[0] = 1;
    for &bundle in &bundles {
        for amount in bundle..=target {
            ways[amount] += ways[amount - bundle];
        }
    }
    println!("ways to make {} with {:?}: {}", target, bundles, ways[target]);
}
