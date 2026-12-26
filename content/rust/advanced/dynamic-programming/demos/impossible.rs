fn fewest(target: usize, bundles: &[usize]) -> Option<u32> {
    let mut best: Vec<Option<u32>> = vec![None; target + 1];
    best[0] = Some(0);
    for amount in 1..=target {
        for &bundle in bundles {
            if bundle <= amount {
                if let Some(rest) = best[amount - bundle] {
                    if best[amount].is_none() || rest + 1 < best[amount].unwrap() {
                        best[amount] = Some(rest + 1);
                    }
                }
            }
        }
    }
    best[target]
}

fn main() {
    println!("{:?}", fewest(17, &[5, 12]));
    println!("{:?}", fewest(7, &[5, 12]));
    println!("{:?}", fewest(24, &[5, 12]));
}
