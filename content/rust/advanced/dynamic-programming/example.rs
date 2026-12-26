fn main() {
    let bundles = [1, 5, 12];
    let target = 15;
    let mut best: Vec<u32> = vec![0; target + 1];
    for amount in 1..=target {
        let mut fewest = u32::MAX;
        for &bundle in &bundles {
            if bundle <= amount && best[amount - bundle] + 1 < fewest {
                fewest = best[amount - bundle] + 1;
            }
        }
        best[amount] = fewest;
    }
    println!("{:?}", best);
    println!("15 passengers need {} bundles", best[target]);
}
